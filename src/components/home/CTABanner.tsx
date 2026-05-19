import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY } from '../../lib/constants';

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-600 to-accent-400" />
      <motion.div
        className="absolute inset-0 opacity-10"
        animate={{ backgroundPositionX: ['0%', '100%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <div className="container-max section-padding !py-16 md:!py-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div data-aos="fade-right">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              Ready to Power Your Next Project?
            </h2>
            <p className="mt-3 text-white/90 text-lg max-w-xl">
              Get competitive quotes on premium electrical products. Fast delivery across India.
            </p>
          </div>
          <div className="flex flex-wrap gap-4" data-aos="fade-left">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-accent-700 font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-lg active:scale-95"
            >
              Get a Quote <ArrowRight size={20} />
            </Link>
            <a
              href={`tel:${COMPANY.phone}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white font-bold px-6 py-3 rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              <Phone size={20} /> Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

