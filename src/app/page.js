import {
  Camera,
  Heart,
  Sparkles,
  Images,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import Reveal from "./Reveal";

const services = [
  {
    icon: Heart,
    title: "Wedding Photography",
    description: "Beautifully capturing every emotion of your special day.",
    image: "/images/services/wedding.webp",
    alt: "Wedding Photography",
  },
  {
    icon: Sparkles,
    title: "Pre-Wedding Shoots",
    description: "Creative and romantic stories before your big day.",
    image: "/images/services/prewedding.webp",
    alt: "Pre-Wedding Shoots",
  },
  {
    icon: Camera,
    title: "Candid Photography",
    description: "Real moments, genuine emotions and natural memories.",
    image: "/images/services/candid.webp",
    alt: "Candid Photography",
  },
  {
    icon: Images,
    title: "Events & Portraits",
    description: "Professional photography for every special occasion.",
    image: "/images/services/events.webp",
    alt: "Events and Portraits",
  },
];

export default function Home() {
  return (
    <main>
      {/* BAR */}
      <nav className="navbar">
        <a href="#" className="logo">
          <Camera size={20} />
          <span>
            TAKE OKAY
            <small>STUDIOS</small>
          </span>
        </a>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://wa.me/918015973383"
          className="nav-button"
          target="_blank"
          rel="noreferrer"
        >
          Let's Talk
        </a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">TAKE OKAY STUDIOS · ARUPPUKKOTTAI</p>

          <h1>
            Moments
            <br />
            That Last
            <br />
            <em>Forever.</em>
          </h1>

          <p className="hero-description">
            Every photograph tells a story.
            <br />
            Let us make yours unforgettable.
          </p>

          <div className="hero-actions">
            <a href="#services" className="gold-button">
              Explore Our Services <ArrowUpRight size={16} />
            </a>

            <a href="#about" className="text-button">
              Discover Our Story
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>EST. WITH PASSION</span>
          <span>CAPTURING LOVE & MEMORIES</span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <Reveal direction="left">
          <div className="about-image">
            <img
              src="/images/wedding/about-wedding.webp"
              alt="Wedding photography by TakeOkay Studios"
            />

            <span className="image-caption">
              CAPTURING LOVE · TAKE OKAY STUDIOS
            </span>
          </div>
        </Reveal>

        <Reveal direction="up">
          <div className="about-content">
            <div className="section-label">
              <span></span>
              ABOUT TAKE OKAY
            </div>

            <p className="small-heading">EVERY MOMENT DESERVES A STORY</p>

            <h2>
              Turning Moments
              <br />
              Into <em>Memories.</em>
            </h2>

            <p className="about-description">
              At TakeOkay Studios, we believe every moment is worth remembering.
              We capture genuine emotions, beautiful celebrations and
              unforgettable stories through our lens.
            </p>

            <p className="about-description">
              From traditional weddings to modern candid photography, our goal
              is to turn your precious moments into memories you can cherish
              forever.
            </p>

            <a href="#services" className="outline-button">
              DISCOVER OUR SERVICES <ArrowUpRight size={16} />
            </a>

            <p className="about-signature">
              <span>✦</span> CAPTURING STORIES, ONE FRAME AT A TIME
            </p>
          </div>
        </Reveal>
      </section>

      {/* FEATURED WEDDING GALLERY */}
      <Reveal direction="up">
        <section className="gallery-section" id="gallery">
          <div className="section-label centered">
            <span></span>
            OUR RECENT WORK
            <span></span>
          </div>

          <h2>
            Beautiful Wedding <em>Stories.</em>
          </h2>

          <p className="gallery-description">
            Every picture holds a beautiful memory.
          </p>

          <div className="gallery-grid">
            <div className="gallery-item">
              <img
                src="/images/wedding/wedding-1.webp"
                alt="Wedding photography"
              />
              <div className="gallery-overlay">
                <span>01</span>
                <h3>Wedding Moments</h3>
              </div>
            </div>

            <div className="gallery-item">
              <img
                src="/images/wedding/wedding-2.webp"
                alt="Candid wedding photography"
              />
              <div className="gallery-overlay">
                <span>02</span>
                <h3>Beautiful Emotions</h3>
              </div>
            </div>

            <div className="gallery-item">
              <img
                src="/images/wedding/wedding-3.webp"
                alt="Wedding couple photography"
              />
              <div className="gallery-overlay">
                <span>03</span>
                <h3>Forever Memories</h3>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-label centered">
          <span></span>
          WHAT WE DO
          <span></span>
        </div>

        <h2>
          Our Creative <em>Services.</em>
        </h2>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.title}>
                <img
                  src={service.image}
                  alt={service.alt}
                  className="service-image"
                />

                <Icon size={30} className="service-icon" />

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact">
                  ENQUIRE NOW <ArrowUpRight size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section" id="contact">
        <p className="section-label centered">
          LET'S CREATE SOMETHING BEAUTIFUL
        </p>

        <h2>
          Your story deserves
          <br />
          to be <em>remembered.</em>
        </h2>

        <p>Have a special moment coming up? Let's make it unforgettable.</p>

        <a
          href="https://wa.me/918015973383"
          target="_blank"
          className="gold-button"
        >
          Book Your Photography <ArrowUpRight size={16} />
        </a>

        <div className="contact-details">
          <span>
            <MapPin size={14} /> Aruppukkottai, Tamil Nadu
          </span>
          <span>
            <Phone size={14} /> +91 80159 73383
          </span>
          <span>
            <Clock size={14} /> Mon – Sat · 10 AM – 8 PM
          </span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#" className="logo">
          <Camera size={18} />
          <span>
            TAKE OKAY
            <small>STUDIOS</small>
          </span>
        </a>

        <p>© 2026 TAKE OKAY STUDIOS. ALL RIGHTS RESERVED.</p>

        <a
          href="https://www.instagram.com/takeokay.studios/"
          target="_blank"
          className="instagram-link"
        >
          <Camera size={16} /> Instagram
        </a>
      </footer>
    </main>
  );
}