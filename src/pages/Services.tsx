import { Helmet } from 'react-helmet-async';
import { Zap, Wrench, Shield, BarChart3, ClipboardCheck, Settings } from 'lucide-react';
import { COMPANY, SERVICES } from '../lib/constants';

const iconMap: Record<string, React.ElementType> = {
  Zap, Wrench, Shield, BarChart3, ClipboardCheck, Settings,
};

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services — {COMPANY.name}</title>
        <meta name="description" content="Professional electrical services including contracting, installation, maintenance, energy audit, and custom panel manufacturing." />
      </Helmet>

      {/* Header */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white" data-aos="fade-up">
            Our Services
          </h1>
          <p className="mt-4 text-white/80 text-lg max-w-2xl" data-aos="fade-up" data-aos-delay="100">
            End-to-end electrical solutions — from consultation to commissioning and beyond.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon] || Zap;
              return (
                <div
                  key={i}
                  className="group bg-white p-8 rounded-2xl border border-border hover:border-secondary/30 hover:shadow-xl transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={i * 100}
                >
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary transition-all duration-300">
                    <Icon className="w-7 h-7 text-secondary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-primary">{service.title}</h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-max text-center" data-aos="fade-up">
          <h2 className="font-heading text-3xl font-bold text-primary">Need a Custom Solution?</h2>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
            Our team of experts can design and implement tailored electrical solutions for your specific requirements.
          </p>
          <a href="/contact" className="btn-primary inline-block mt-6">
            Discuss Your Project
          </a>
        </div>
      </section>
    </>
  );
}

