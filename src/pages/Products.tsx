import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COMPANY, PRODUCT_CATEGORIES } from '../lib/constants';

export default function Products() {
  return (
    <>
      <Helmet>
        <title>Products — {COMPANY.name}</title>
        <meta name="description" content="Browse our comprehensive range of electrical products - cables, switchgears, panels, LED lighting, and more." />
      </Helmet>

      {/* Header */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white" data-aos="fade-up">
            Our Products
          </h1>
          <p className="mt-4 text-white/80 text-lg max-w-2xl" data-aos="fade-up" data-aos-delay="100">
            Complete range of premium electrical products for every need — all ISI certified and quality assured.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-surface">
        <div className="container-max">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCT_CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.slug}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300 }}
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <Link
                  to={`/products/${cat.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-border hover:border-secondary/30 hover:shadow-xl transition-all duration-300 h-full"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
                    <h3 className="absolute bottom-4 left-5 font-heading font-bold text-2xl text-white">
                      {cat.name}
                    </h3>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 text-sm leading-relaxed">{cat.description}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {cat.features.slice(0, 3).map((f, j) => (
                        <li key={j} className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full font-medium">
                          {f}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-1 mt-4 text-secondary font-semibold text-sm group-hover:gap-2 transition-all">
                      View Details <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

