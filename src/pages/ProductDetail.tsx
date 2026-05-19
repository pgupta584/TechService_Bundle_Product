import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { COMPANY, PRODUCT_CATEGORIES } from '../lib/constants';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = PRODUCT_CATEGORIES.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary">Product Not Found</h1>
          <Link to="/products" className="mt-4 inline-block btn-secondary">Back to Products</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{product.name} — {COMPANY.name}</title>
        <meta name="description" content={product.description} />
      </Helmet>

      {/* Header */}
      <section className="gradient-hero py-16 md:py-24">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <Link to="/products" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={18} /> Back to Products
          </Link>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white" data-aos="fade-up">
            {product.name}
          </h1>
          <p className="mt-4 text-white/80 text-lg max-w-2xl" data-aos="fade-up" data-aos-delay="100">
            {product.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Image */}
            <div data-aos="fade-right">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-80 md:h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            {/* Details */}
            <div data-aos="fade-left">
              <h2 className="font-heading text-2xl font-bold text-primary">Key Features</h2>
              <ul className="mt-4 space-y-3">
                {product.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                    <span className="text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>

              <h2 className="font-heading text-2xl font-bold text-primary mt-10">Product Range</h2>
              <div className="mt-4 space-y-3">
                {product.products.map((p, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border">
                    <span className="font-medium text-gray-800">{p.name}</span>
                    <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full">{p.spec}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary">Request Quotation</Link>
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}?text=Hi, I'm interested in ${product.name}. Please share pricing and details.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

