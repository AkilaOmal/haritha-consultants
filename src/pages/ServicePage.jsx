import { useParams, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';
import './ServicePage.css';

function ServicePage() {
  const { slug } = useParams();

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return (
      <main className="section container">
        <h1>Service Not Found</h1>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  return (
    <main className="service-page">

      {/* Service Hero */}
      <section className="service-hero">
        <div className="container">

          <div className="service-breadcrumb">
            <Link to="/">Home</Link>
            <span> / </span>
            <a href="/#services">Services</a>
            <span> / {service.title}</span>
          </div>

          <span className="service-label">
            Engineering Consultancy
          </span>

          <h1>{service.title}</h1>

          <p>{service.description}</p>

          <a href="/#contact" className="service-cta">
            Discuss Your Project
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* Service Overview */}
     {/* Service Overview */}
{/* Service Overview */}
<section className="section service-overview">
  <div className="container overview-grid">

    <div className="overview-content">
      <span className="eyebrow dark">
        Our Expertise
      </span>

      <h2>Service Overview</h2>

      <p>{service.overview || service.description}</p>
    </div>

    {service.image && (
      <div className="overview-image">
        <img
          src={service.image}
          alt={service.imageAlt || service.title}
          loading="lazy"
        />
      </div>
    )}

  </div>
</section>

{/* Service Offerings */}
{service.offerings && (
  <section className="section service-offerings">
    <div className="container">

      <h2>What We Offer</h2>

      <div className="offering-grid">
        {service.offerings.map((offering) => (
          <div className="offering-card" key={offering}>
            <CheckCircle2 size={24} />
            <h3>{offering}</h3>
          </div>
        ))}
      </div>

    </div>
  </section>
)}

{/* Service Benefits */}
{service.benefits && (
  <section className="section service-benefits">
    <div className="container">

      <h2>Benefits of Our Service</h2>

      <ul className="benefit-list">
        {service.benefits.map((benefit) => (
          <li key={benefit}>
            <CheckCircle2 size={20} />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>

    </div>
  </section>
)}

    </main>
  );
}

export default ServicePage;