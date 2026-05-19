import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { STATS, COMPANY } from '../../lib/constants';

export default function AboutSnapshot() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="section-padding bg-white relative overflow-hidden" ref={ref}>
      {/* Soft bg blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/4 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="container-max relative">
        {/* Top section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14" data-aos="fade-up">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-secondary uppercase mb-3 bg-secondary/8 px-3 py-1.5 rounded-full border border-secondary/15">
              <TrendingUp size={12} /> About Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary leading-tight">
              India's Trusted<br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent"> Electrical Partner</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed md:text-right">
            For over two decades, {COMPANY.name} has been delivering premium electrical solutions to homes, businesses, and industries across India.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300 }}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="relative group"
            >
              <div className="relative bg-surface border border-border rounded-2xl p-6 text-center overflow-hidden hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/8 transition-all duration-300">
                {/* Background accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 to-secondary/4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                {/* Number */}
                <div className="relative text-4xl md:text-5xl font-heading font-extrabold text-primary leading-none">
                  {inView ? <CountUp end={stat.value} duration={2.5} separator="," /> : '0'}
                  <span className="text-accent text-3xl">{stat.suffix}</span>
                </div>
                {/* Label */}
                <p className="relative mt-3 text-sm font-semibold text-gray-500 group-hover:text-secondary transition-colors">{stat.label}</p>
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-secondary to-accent transition-all duration-500 rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
