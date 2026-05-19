import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { COMPANY } from '../lib/constants';
import ContactForm from '../components/forms/ContactForm';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us — {COMPANY.name}</title>
        <meta name="description" content="Get in touch with MM Voltech Pvt. Ltd. for product enquiries, quotations, and support." />
      </Helmet>

      {/* Header */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white" data-aos="fade-up">
            Contact Us
          </h1>
          <p className="mt-4 text-white/80 text-lg max-w-2xl" data-aos="fade-up" data-aos-delay="100">
            We'd love to hear from you. Reach out for enquiries, quotations, or support.
          </p>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6" data-aos="fade-right">
              <div className="bg-white p-6 rounded-2xl border border-border">
                <h3 className="font-heading font-bold text-lg text-primary mb-4">Get In Touch</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Address</p>
                      <p className="text-sm text-gray-600">{COMPANY.address}</p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Phone</p>
                      <a href={`tel:${COMPANY.phone}`} className="text-sm text-secondary hover:underline">{COMPANY.phone}</a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Email</p>
                      <a href={`mailto:${COMPANY.email}`} className="text-sm text-secondary hover:underline">{COMPANY.email}</a>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Business Hours</p>
                      <p className="text-sm text-gray-600">{COMPANY.businessHours}</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map */}
              <div className="bg-white p-2 rounded-2xl border border-border overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5876547!2d77.209!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzUwLjAiTiA3N8KwMTInMzIuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2" data-aos="fade-left">
              <div className="bg-white p-8 rounded-2xl border border-border">
                <h3 className="font-heading font-bold text-2xl text-primary mb-2">Send Us an Enquiry</h3>
                <p className="text-gray-600 text-sm mb-6">Fill out the form and we'll get back to you within 24 hours.</p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

