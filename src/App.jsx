import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ServicePage from './pages/ServicePage.jsx';
import emailjs from '@emailjs/browser';
import Layout from './components/Layout.jsx';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Gauge,
  Globe2,
  HardHat,
  Leaf,
  Mail,
  MapPin,
  Flame,
  Layers,
  Calculator,
  FileCheck,
  Droplets,
  Zap,
  
  
  Phone,
  ShieldCheck,
  Sparkles,
  SunMedium,
  
} from 'lucide-react';
import './App.css';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const heroCapabilities = [
  {
    icon: HardHat,
    title: 'RIBA Stages 1 to 5',
    description: 'Design support from project brief to construction',
  },
  {
    icon: FileCheck,
    title: 'Building Regulations',
    description: 'Design to comply with Part F (ventilation), Part L (energy efficiency) and Part O (overheating)',
  },
  {
    icon: Gauge,
    title: 'Building performance',
    description: 'Energy, overheating and daylight assessments',
  },
];

const services = [
  {
    icon: Building2,
    title: 'MEP Design',
    description:
      'Mechanical, electrical and public health design for building projects.',
    href: '/services/mep-design',
  },
  {
    icon: Flame,
    title: 'Underfloor Heating Design',
    description:
      'Efficient heating system design and room-by-room heat loss calculations.',
    href: '/services/underfloor-heating-design',
  },
  {
    icon: Layers,
    title: 'BIM Modelling and CAD Drafting',
    description:
      'Professional BIM modelling, clash detection and CAD drawing services.',
    href: '/services/bim-modelling-cad-drafting',
  },
  {
    icon: Calculator,
    title: 'Mechanical Estimating and BoQ',
    description:
      'Mechanical cost estimation, quantity take-offs and bills of quantities.',
    href: '/services/mechanical-estimating-boq',
  },
  {
    icon: Gauge,
    title: 'SAP Calculations',
    description:
      'Accurate energy performance calculations and technical reporting.',
    href: '/services/sap-calculations',
  },
  {
    icon: ShieldCheck,
    title: 'SBEM / DSM Calculations',
    description:
      'Energy performance and compliance calculations for non-domestic buildings.',
    href: '/services/sbem-dsm-calculations',
  },
  {
    icon: FileCheck,
    title: 'Domestic EPC Assessments',
    description:
      'Energy Performance Certificates for new and existing residential buildings.',
    href: '/services/domestic-epc',
  },
  {
    icon: Droplets,
    title: 'Part G Water Efficiency',
    description:
      'Water efficiency calculations to support residential building compliance.',
    href: '/services/part-g-water-efficiency',
  },
  {
    icon: Sparkles,
    title: 'TM59 / Part O Overheating',
    description:
      'Thermal comfort analysis and overheating risk assessments.',
    href: '/services/tm59-part-o-overheating',
  },
  {
    icon: SunMedium,
    title: 'Daylight / Sunlight Assessment',
    description:
      'Daylight, sunlight and overshadowing assessments for building projects.',
    href: '/services/daylight-sunlight-assessment',
  },
  {
    icon: Zap,
    title: 'Energy Modelling and Simulation',
    description:
      'Building energy modelling to support efficient and sustainable design.',
    href: '/services/energy-modelling-simulation',
  },
];

const reasons = [
  {
    icon: HardHat,
    title: 'Engineering expertise',
    description: 'Practical, design-led engineering support from concept through delivery.',
  },
  {
    icon: Compass,
    title: 'Client-focused solutions',
    description: 'Responsive collaboration and tailored strategies for each project brief.',
  },
  {
    icon: Leaf,
    title: 'Sustainability-conscious design',
    description: 'Performance-led thinking that supports efficient, high-quality building outcomes.',
  },
  {
    icon: Globe2,
    title: 'International experience',
    description: 'A global outlook shaped by projects across multiple regions and sectors.',
  },
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: 'General Enquiry',
  message: '',
};

function HomePage() {
  
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message:
          'EmailJS is not configured yet. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to your environment to enable form delivery.',
      });
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          project_type: formData.service,
          message: formData.message || 'No additional message provided.',
        },
        publicKey,
      );

      setStatus({
        type: 'success',
        message: 'Your enquiry has been sent successfully. We will be in touch shortly.',
      });
      setFormData(initialForm);
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong while sending your message. Please email info@haritha.co.uk directly.',
      });
    }
  };

  return (
    
      

      <main>
        <section className="hero section" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">MEP Design and Building Performance Consultants in London</span>
              <h1>MEP design for efficient, comfortable and compliant buildings</h1>
              <p className="lead">
                Haritha Consultants designs the mechanical, electrical and public health (MEP)
                systems that buildings depend on: heating, cooling, ventilation, power, lighting,
                water and drainage. We work with architects, developers and lead consultants in
                the UK, Europe and other international markets.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="primary-btn">
                  Discuss Your Project <ArrowRight size={18} />
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Haritha building design visual">
              <div className="visual-card main-card">
                <img
                  src="/haritha-project-hero.png"
                  alt="Haritha coastal high-rise development project"
                />
              </div>
              <div className="floating-panel panel-top">
                <span className="panel-label">Trusted partner</span>
                <strong>MEP design consultancy</strong>
              </div>
              <div className="floating-panel panel-bottom">
                <span className="panel-label">International presence</span>
                <strong>UK • Sri Lanka</strong>
                <a
                  className="panel-link"
                  href="https://www.haritha.lk/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Overseas Office: Sri Lanka
                </a>
              </div>
            </div>
          </div>
          <div className="container hero-capabilities">
            {heroCapabilities.map(({ icon: Icon, title, description }) => (
              <div key={title} className="hero-capability">
                <span className="icon-wrap"><Icon size={18} /></span>
                <span className="hero-capability-copy">
                  <strong>{title}</strong>
                  <span>{description}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="section intro" id="about">
          <div className="container intro-grid">
            <div className="intro-media">
              <img
                src="/mep-about-drawing.jpeg"
                alt="MEP plant-room and services drawing"
              />
            </div>

            <div className="intro-copy">
              <span className="eyebrow dark">About Haritha Consultants</span>
              <h2>An MEP consultancy that joins your design team</h2>
              <p>
                Haritha Consultants Limited is a building services engineering consultancy
                based in Sutton, South London, with an office in Sri Lanka. We design
                mechanical, electrical and public health (MEP) systems for residential,
                commercial and industrial buildings.
              </p>
              <p>
                You can appoint us directly or bring us into a larger team as a sub-consultant
                when a project needs specialist knowledge or more design capacity.
              </p>

              <ul className="check-list about-feature-list">
                <li>
                  <CheckCircle2 size={18} />
                  <span>
                    <strong>Full design or a single service</strong>
                    <small>A complete MEP design, or one SAP, overheating or daylight assessment.</small>
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>
                    <strong>Coordinated with architecture and structure</strong>
                    <small>Plant rooms, risers and ceiling voids agreed early with the design team.</small>
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={18} />
                  <span>
                    <strong>Client confidentiality</strong>
                    <small>Much of our work cannot be published. Ask us, and we will share what we can.</small>
                  </span>
                </li>
              </ul>

              <div className="about-actions">
                <Link to="/#contact" className="secondary-btn">About Our Consultancy</Link>
                <Link to="/#services" className="text-link">View our MEP design services</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="hs" id="services" aria-labelledby="services-title">
          <div className="hs-wrap">
            <p className="hs-lead">What we do</p>
            <h2 id="services-title">MEP design, compliance and building performance services</h2>
            <p className="hs-intro">
              Appoint us for a complete design or a single calculation, at any point from RIBA Stage 1 to Stage 5.
            </p>
            <div className="hs-table">
              <div className="hs-group">
                <h3>Design</h3>
                <article>
                  <span className="hs-tile" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4ZM4 4l16 16M20 4 4 20" /></svg>
                  </span>
                  <div><h4><a href="/services/mep-design/">MEP design</a></h4><p>Mechanical, electrical and public health design, including ventilation to Part F.</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M3 5h15a2.500 2.500 0 0 1 0 5H6a2.500 2.500 0 0 0 0 5h15M3 19.500h18" /></svg>
                  </span>
                  <div><h4><a href="/services/underfloor-heating-design/">Underfloor heating design</a></h4><p>Room-by-room heat loss calculations, pipe layouts and heating zones.</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 4h11v11H4ZM9 9h11v11H9Z" /></svg>
                  </span>
                  <div><h4><a href="/services/bim-modelling-cad-drafting/">BIM modelling and CAD drafting</a></h4><p>Coordinated 3D models, clash detection and technical drawings.</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4ZM4 9h16M4 14.500h16M14.500 4v16" /></svg>
                  </span>
                  <div><h4><a href="/services/mechanical-estimating-boq/">Mechanical estimating and BoQ</a></h4><p>Quantity take-offs, cost estimates and bills of quantities.</p></div>
                </article>
              </div>

              <div className="hs-group">
                <h3>Building Regulations compliance</h3>
                <article>
                  <span className="hs-tile" aria-hidden="true">L</span>
                  <div><h4><a href="/services/sap-calculations/">SAP calculations</a></h4><p>Part L energy calculations for new homes.</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">L</span>
                  <div><h4><a href="/services/sbem-dsm-calculations/">SBEM and DSM calculations</a></h4><p>Part L energy calculations for <span className="hs-nb">non-domestic</span> buildings.</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">O</span>
                  <div><h4><a href="/services/part-o-overheating-assessment/">TM59 overheating assessments</a></h4><p>Part O dynamic thermal modelling for new homes, to CIBSE TM59.</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">G</span>
                  <div><h4><a href="/services/part-g-water-efficiency/">Water efficiency calculations</a></h4><p>Part G water use calculations for new homes.</p></div>
                </article>
              </div>

              <div className="hs-group">
                <h3>Building performance</h3>
                <article>
                  <span className="hs-tile" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2 2M16.700 16.700l2 2M18.700 5.300l-2 2M7.300 16.700l-2 2" /></svg>
                  </span>
                  <div><h4><a href="/services/daylight-sunlight-assessment/">Daylight and sunlight assessments</a></h4><p>Daylight, sunlight and overshadowing studies to BRE guidance (BR 209).</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M3.500 3.500v17h17M6.500 15.500c3 0 3-8 6-8s3 5 7.500 5" /></svg>
                  </span>
                  <div><h4><a href="/services/energy-modelling-simulation/">Energy modelling and simulation</a></h4><p>Heating, cooling and lighting demand tested while the design can still change.</p></div>
                </article>
                <article>
                  <span className="hs-tile" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 4.500h7M4 9.500h10M4 14.500h13M4 19.500h16" /></svg>
                  </span>
                  <div><h4><a href="/services/domestic-epc-assessment/">Domestic EPC assessments</a></h4><p>Energy Performance Certificates for new and existing homes.</p></div>
                </article>
                <div className="hs-help">
                  <p><strong>Not sure which you need?</strong> Send us your drawings and we will advise.</p>
                  <a href="/#contact">Discuss Your Project</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section expertise" id="expertise">
          <div className="container">
            <div className="section-heading center-heading">
              <span className="eyebrow dark">Our expertise</span>
              <h2>Technical capabilities across building services and performance</h2>
              <p className="expertise-intro">
                Our work is often delivered alongside lead consultants and project teams.
                Because many engagements are confidential, this website focuses on the
                services and technical expertise we provide.
              </p>
            </div>
            <div className="expertise-grid">
              {[
                ['MEP design', 'Coordinated mechanical, electrical and public-health design for buildings.'],
                ['Building performance', 'Energy, overheating, daylight and sunlight assessments.'],
                ['BIM and CAD', 'Technical modelling and coordinated drawing support.'],
                ['Compliance', 'Design support for relevant Building Regulations and project requirements.'],
              ].map(([title, description]) => (
                <article key={title} className="expertise-card">
                  <CheckCircle2 size={22} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section reasons" id="why-us">
          <div className="container">
            <div className="section-heading center-heading">
              <span className="eyebrow dark">Why choose us</span>
              <h2>Professional, practical, and sustainability-minded</h2>
            </div>

            <div className="reason-grid">
              {reasons.map(({ icon: Icon, title, description }) => (
                <article key={title} className="reason-card">
                  <span className="reason-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section feature-band">
          <div className="container feature-band-inner">
            <div className="feature-copy">
              <span className="eyebrow light">Sustainable engineering</span>
              <h2>Designing more efficient, resilient buildings for the future.</h2>
            </div>
            <a href="#services" className="primary-btn light-btn">
              Explore Services
            </a>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow dark">Let’s talk</span>
              <h2>Let’s Discuss Your Project</h2>
              <p>
                Whether you need MEP design support, compliance assessments, or building
                performance advice, our team is ready to help.
              </p>

              <div className="contact-list">
                <div className="contact-item">
                  <MapPin size={18} />
                  <div>
                    <strong>Haritha Consultants Limited</strong>
                    <span>06, Sutton Plaza, Sutton Court Road, SM1 4FS, Sutton, United Kingdom</span>
                  </div>
                </div>
                <div className="contact-item">
                  <Phone size={18} />
                  <a href="tel:+447402942751">+44 7402 947251</a>
                </div>
                <div className="contact-item">
                  <Mail size={18} />
                  <a href="mailto:info@haritha.co.uk">info@haritha.co.uk</a>
                </div>
              </div>

              <div className="office-blocks">
                <div>
                  <h3>Sri Lanka</h3>
                  <p>
                    Haritha Consultants Pvt Ltd
                    <br />
                    No.14, School Avenue, Nawala, Rajagiriya,
                    <br />
                    Sri Lanka
                  </p>
                </div>
                
              </div>
            </div>

            <div className="contact-form-wrap">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="field-row">
                  <label>
                    <span>Name</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                    />
                  </label>
                </div>

                <div className="field-row two-up">
                  <label>
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      required
                    />
                  </label>
                  <label>
                    <span>Telephone</span>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Your number"
                    />
                  </label>
                </div>

                <div className="field-row">
                  <label>
                    <span>Project type</span>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                    >
                      <option>General Enquiry</option>
                      <option>SAP Calculations</option>
                      <option>Daylight / Sunlight Assessment</option>
                      <option>TM59 / Part O Overheating Assessments</option>
                      <option>SBEM / DSM Calculation Services</option>
                      <option>MEP Design</option>
                    </select>
                  </label>
                </div>

                <div className="field-row">
                  <label>
                    <span>Project details</span>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="5"
                      placeholder="Tell us about your project requirements"
                    />
                  </label>
                </div>

                {status.message ? (
                  <p className={`form-status ${status.type}`}>{status.message}</p>
                ) : null}

                <button type="submit" className="primary-btn submit-btn">
                  Send Enquiry
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

     
    
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/services/:slug"
          element={<ServicePage />}
        />
      </Route>
    </Routes>
  );
}

export default App;
