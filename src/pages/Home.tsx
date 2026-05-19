import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import AboutSnapshot from '../components/home/AboutSnapshot';
import ProductsOverview from '../components/home/ProductsOverview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ClientsCarousel from '../components/home/ClientsCarousel';
import Testimonials from '../components/home/Testimonials';
import CTABanner from '../components/home/CTABanner';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>MM Voltech Pvt. Ltd. — Premium Electrical Products & Solutions</title>
        <meta name="description" content="MM Voltech Pvt. Ltd. — Leading manufacturer and supplier of premium electrical products including cables, wires, switchgears, MCBs, distribution panels, and LED lighting solutions." />
      </Helmet>
      <Hero />
      <AboutSnapshot />
      <ProductsOverview />
      <WhyChooseUs />
      <ClientsCarousel />
      <Testimonials />
      <CTABanner />
    </>
  );
}

