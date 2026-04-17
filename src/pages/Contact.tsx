import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { contactFormSchema, type ContactFormData } from '../utils/formValidation';
import { submitContactForm } from '../utils/api';
import Button from '../components/ui/Button';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const result = await submitContactForm(data);
      setSubmitStatus({ type: 'success', message: result.message });
      reset();
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Something went wrong. Please try again or contact us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white pt-24">
      <section className="relative py-20 md:py-32 lg:py-40 bg-white overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://a.1stdibscdn.com/trade/TRADE_PROJECT/1695612833_ke1er/Karla-Garcia-DesignStudio-Mulholland-Drive_024_AB.jpg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-light mb-6 text-white">
            Let's Begin Your Luxury Home <span className="font-normal">Journey</span>
          </h1>
          <div className="w-24 h-px bg-[#f7d65e] mx-auto mb-6"></div>
          <p className="text-xl text-white/90 font-light max-w-2xl mx-auto">
            Connect with us to discover your dream residence or discuss your next project
          </p>
        </div>
      </section>

      <section className="py-8 md:py-16 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-[#f7d65e]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-[#f7d65e]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal mb-3">Call Us</h3>
              <p className="text-gray-600 font-light mb-4">Speak directly with our team</p>
              <a
                href="tel:+919811343475"
                className="text-[#f7d65e] hover:text-[#faae35] font-light transition-colors"
              >
                +91 98113 43475
              </a>
            </div>

            <div className="bg-white p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-[#f7d65e]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-[#f7d65e]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal mb-3">Email Us</h3>
              <p className="text-gray-600 font-light mb-4">Send us your inquiries</p>
              <a
                href="mailto:info@sysdevelopers.com"
                className="text-[#f7d65e] hover:text-[#faae35] font-light transition-colors"
              >
                info@sysdevelopers.com
              </a>
            </div>

            <div className="bg-white p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-[#f7d65e]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-[#f7d65e]" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-normal mb-3">WhatsApp</h3>
              <p className="text-gray-600 font-light mb-4">Quick response on chat</p>
              <a
                href="https://wa.me/919811343475"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f7d65e] hover:text-[#faae35] font-light transition-colors"
              >
                +91 98113 43475
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-light mb-6">
                Send Us a <span className="font-normal">Message</span>
              </h2>
              <div className="w-16 h-px bg-[#f7d65e] mb-8"></div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                {submitStatus && (
                  <div
                    className={`p-4 rounded border ${
                      submitStatus.type === 'success'
                        ? 'bg-green-50 border-green-200 text-green-800'
                        : 'bg-red-50 border-red-200 text-red-800'
                    }`}
                    role="alert"
                  >
                    <div className="flex items-center space-x-2">
                      {submitStatus.type === 'success' ? (
                        <CheckCircle className="w-5 h-5" strokeWidth={1.5} />
                      ) : (
                        <AlertCircle className="w-5 h-5" strokeWidth={1.5} />
                      )}
                      <p className="font-light">{submitStatus.message}</p>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-gray-700 font-light mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register('name')}
                    className={`w-full px-4 py-3 border transition-colors font-light ${
                      errors.name
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#f7d65e] focus:outline-none focus:border-[#faae35]'
                    }`}
                    placeholder="Your name"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-600 font-light" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-light mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      {...register('email')}
                      className={`w-full px-4 py-3 border transition-colors font-light ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#f7d65e] focus:outline-none focus:border-[#faae35]'
                      }`}
                      placeholder="your@email.com"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-sm text-red-600 font-light" role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-light mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      {...register('phone')}
                      className={`w-full px-4 py-3 border transition-colors font-light ${
                        errors.phone
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#f7d65e] focus:outline-none focus:border-[#faae35]'
                      }`}
                      placeholder="+91 98113 43475"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1 text-sm text-red-600 font-light" role="alert">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-700 font-light mb-2">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="subject"
                    {...register('subject')}
                    className={`w-full px-4 py-3 border transition-colors font-light ${
                      errors.subject
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#f7d65e] focus:outline-none focus:border-[#faae35]'
                    }`}
                    aria-invalid={errors.subject ? 'true' : 'false'}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  >
                    <option value="">Select a subject</option>
                    <option value="property-inquiry">Property Inquiry</option>
                    <option value="site-visit">Schedule Site Visit</option>
                    <option value="investment">Investment Opportunity</option>
                    <option value="general">General Inquiry</option>
                  </select>
                  {errors.subject && (
                    <p id="subject-error" className="mt-1 text-sm text-red-600 font-light" role="alert">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 font-light mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    {...register('message')}
                    rows={6}
                    className={`w-full px-4 py-3 border transition-colors font-light resize-none ${
                      errors.message
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-[#f7d65e] focus:outline-none focus:border-[#faae35]'
                    }`}
                    placeholder="Tell us about your requirements..."
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  ></textarea>
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-sm text-red-600 font-light" role="alert">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button type="submit" isLoading={isSubmitting} variant="primary">
                  <Send className="w-5 h-5" strokeWidth={1.5} />
                  <span>Send Message</span>
                </Button>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-light mb-6">
                  Visit Our <span className="font-normal">Office</span>
                </h2>
                <div className="w-16 h-px bg-[#f7d65e] mb-8"></div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#f7d65e]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[#f7d65e]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-xl font-normal mb-2">Address</h3>
                      <p className="text-gray-600 font-light leading-relaxed">
                        SYS Developers Head Office
                        <br />
                        Plot No. 585, Golf Course Road,
                        <br />
                        Sector 43, Gurugram, Haryana
                        <br />
                         122003, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-[#f7d65e]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[#f7d65e]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-xl font-normal mb-2">Business Hours</h3>
                      <p className="text-gray-600 font-light leading-relaxed">
                        Monday - Saturday: 10:00 AM - 7:00 PM
                        <br />
                        Sunday: 11:00 AM - 5:00 PM
                        <br />
                        <span className="text-[#f7d65e]">Site visits by appointment</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#fafafa] p-8 border border-gray-200">
                <h3 className="text-2xl font-normal mb-4">Quick Response</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-6">
                  Our team typically responds within 2-4 hours during business hours. For urgent inquiries, please call
                  us directly.
                </p>
                <div className="flex items-center space-x-2 text-[#f7d65e] font-light">
                  <Phone className="w-5 h-5" strokeWidth={1.5} />
                  <span>+91 98113 43475</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-0 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="h-[400px] md:h-[500px] lg:h-[600px] relative overflow-hidden rounded-lg shadow-2xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7015.419347896491!2d77.096263!3d28.458167!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1985afb5d885%3A0x4d2a32ce27fd9786!2sSYS%20Developers!5e0!3m2!1sen!2sus!4v1765772076804!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SYS Developers Location"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </section>

      
    </div>
  );
}
