import { Helmet } from 'react-helmet-async';
import { Target, Eye, Award, Users, Building } from 'lucide-react';
import { COMPANY, CERTIFICATIONS, TEAM } from '../lib/constants';

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us — {COMPANY.name}</title>
        <meta name="description" content="Learn about MM Voltech Pvt. Ltd.'s 25+ year journey in manufacturing premium electrical products." />
      </Helmet>

      {/* Page Header */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white" data-aos="fade-up">
            About Us
          </h1>
          <p className="mt-4 text-white/80 text-lg max-w-2xl" data-aos="fade-up" data-aos-delay="100">
            Powering India since {COMPANY.founded} with quality, innovation, and trust.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="font-heading text-3xl font-bold text-primary">Our Story</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Founded in {COMPANY.founded}, MM Voltech Pvt. Ltd. started as a small workshop with a big vision — to provide India with world-class electrical products at competitive prices. Over two decades later, we've grown into one of the most trusted names in the Indian electrical industry.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Our commitment to quality, innovation, and customer satisfaction has earned us partnerships with leading construction companies, government projects, and industrial enterprises across 15+ states.
              </p>
            </div>
            <div className="relative" data-aos="fade-left">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=400&fit=crop"
                alt="Our manufacturing facility"
                className="rounded-2xl shadow-lg w-full"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -left-4 bg-accent text-white px-6 py-3 rounded-xl font-heading font-bold shadow-lg">
                Since {COMPANY.founded}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-border" data-aos="fade-up">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-primary">Our Mission</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                To manufacture and deliver premium electrical products that meet international standards, ensuring safety, reliability, and efficiency for every Indian home, business, and industry.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-border" data-aos="fade-up" data-aos-delay="150">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading text-xl font-bold text-primary">Our Vision</h3>
              <p className="mt-3 text-gray-600 leading-relaxed">
                To become India's most trusted electrical brand, known for innovation, quality, and making premium electrical solutions accessible to all segments of society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="font-heading text-3xl font-bold text-primary">Certifications & Standards</h2>
            <p className="mt-3 text-gray-600">Quality assured at every step of manufacturing</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTIFICATIONS.map((cert, i) => (
              <div
                key={i}
                className="flex items-center justify-center p-4 bg-surface rounded-xl border border-border text-center hover:border-secondary/30 hover:shadow-md transition-all"
                data-aos="zoom-in"
                data-aos-delay={i * 80}
              >
                <div>
                  <Award className="w-8 h-8 text-accent mx-auto mb-2" />
                  <span className="text-xs font-semibold text-gray-700">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="text-center mb-10" data-aos="fade-up">
            <h2 className="font-heading text-3xl font-bold text-primary">Our Leadership</h2>
            <p className="mt-3 text-gray-600">Experienced professionals driving our vision forward</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TEAM.map((member, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl border border-border text-center hover:shadow-lg transition-all"
                data-aos="fade-up"
                data-aos-delay={i * 150}
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-primary/60" />
                </div>
                <h3 className="font-heading font-bold text-lg text-primary">{member.name}</h3>
                <p className="text-secondary font-medium text-sm mt-1">{member.role}</p>
                <p className="text-gray-600 text-sm mt-3">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="section-padding bg-white">
        <div className="container-max text-center" data-aos="fade-up">
          <h2 className="font-heading text-3xl font-bold text-primary">Our Infrastructure</h2>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our state-of-the-art manufacturing facility spans over 50,000 sq ft, equipped with modern machinery and testing labs. We maintain strict quality control with in-house testing as per IS/IEC standards before every product reaches our customers.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {[
              { icon: Building, label: '50,000+ sq ft', sub: 'Manufacturing Area' },
              { icon: Award, label: 'NABL Lab', sub: 'Testing Facility' },
              { icon: Users, label: '200+', sub: 'Skilled Workforce' },
              { icon: Target, label: '99.5%', sub: 'Quality Pass Rate' },
            ].map(({ icon: Icon, label, sub }, i) => (
              <div key={i} className="p-5 rounded-xl bg-surface border border-border">
                <Icon className="w-8 h-8 text-secondary mx-auto mb-2" />
                <p className="font-heading font-bold text-lg text-primary">{label}</p>
                <p className="text-gray-500 text-sm">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

