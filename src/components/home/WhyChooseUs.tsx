import { BadgeCheck, Truck, Award, IndianRupee, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../../lib/constants';

const iconMap: Record<string, React.ElementType> = {
  BadgeCheck, Truck, Award, IndianRupee, ShieldCheck,
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0F2A4A 0%, #0C4A6E 100%)' }}>
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-secondary/10 blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent/8 blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />
      {/* Circuit dots */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />

      <div className="container-max relative">
        {/* Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-accent uppercase mb-3 bg-accent/15 px-3 py-1.5 rounded-full border border-accent/25">
            <ShieldCheck size={12} /> Why Choose Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mt-2">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-500">MM Voltech?</span>
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto text-sm leading-relaxed">
            Decades of trust, quality, and commitment powering India's growth story.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = iconMap[item.icon] || BadgeCheck;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 280 }}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="group relative bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent/30 rounded-2xl p-7 text-center transition-all duration-300 backdrop-blur-sm overflow-hidden"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                <div className="relative w-16 h-16 mx-auto rounded-2xl bg-white/10 group-hover:bg-accent/20 flex items-center justify-center transition-all duration-300 mb-5">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="relative font-heading font-bold text-lg text-white mb-2">{item.title}</h3>
                <p className="relative text-white/55 text-sm leading-relaxed group-hover:text-white/75 transition-colors">{item.description}</p>

                {/* Number badge */}
                <div className="absolute top-4 right-4 w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-[10px] font-bold text-white/25 group-hover:text-accent/60 transition-colors">
                  0{i + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
