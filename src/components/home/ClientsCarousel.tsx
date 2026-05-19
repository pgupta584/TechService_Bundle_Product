import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { CLIENTS } from '../../lib/constants';

export default function ClientsCarousel() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-max">
        <div className="text-center mb-10" data-aos="fade-up">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
            Trusted By Industry Leaders
          </h2>
          <p className="mt-3 text-gray-600">Serving India's top construction and infrastructure companies</p>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={40}
          slidesPerView={2}
          loop={true}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          className="py-4"
        >
          {CLIENTS.map((client, i) => (
            <SwiperSlide key={i}>
              <div className="flex items-center justify-center h-20 px-6 bg-white rounded-xl border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300">
                <span className="font-heading font-bold text-gray-400 text-sm md:text-base text-center">
                  {client}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

