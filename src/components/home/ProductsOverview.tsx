import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../lib/constants';

export default function ProductsOverview() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-max">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
            Our Product Range
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive electrical solutions from cables to LED lighting — all ISI certified and quality assured.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.slug}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <Link
                to={`/products/${cat.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden border border-border hover:border-secondary/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 font-heading font-bold text-xl text-white">
                    {cat.name}
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-gray-600 text-sm line-clamp-2">{cat.description}</p>
                  <span className="inline-flex items-center gap-1 mt-3 text-secondary text-sm font-semibold group-hover:gap-2 transition-all">
                    View Products <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

