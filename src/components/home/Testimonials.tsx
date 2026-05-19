import Slider from 'react-slick';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../../lib/constants';

export default function Testimonials() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
            What Our Clients Say
          </h2>
          <p className="mt-3 text-gray-600">Real feedback from real partners</p>
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          <Slider {...settings}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="px-3">
                <div className="bg-surface rounded-2xl p-6 md:p-8 border border-border h-full">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={18} className="text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-gray-700 italic leading-relaxed">"{t.content}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                      <span className="font-bold text-secondary text-sm">
                        {t.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-primary text-sm">{t.name}</p>
                      <p className="text-gray-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}

