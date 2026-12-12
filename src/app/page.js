"use client";

import { useState } from "react";

import {
  Camera,
  Heart,
  Sparkles,
  Images,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  X,
  MessageCircle,
  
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

const reviews = [
  {
    initial: "S",
    name: "Shanmuga Raja",
    details: "4 reviews · 3 photos",
    date: "2 months ago",
    message:
      "We had such a wonderful experience with the photography team for my puberty function. The photographers were extremely friendly and made me feel so comfortable throughout the entire shoot. They were very patient, sweet, and made sure I felt confident and natural in every picture. The outdoor shoot was also amazing, and the photos came out so beautiful and memorable. We're really happy with their work and the way they captured every special moment so perfectly. Definitely a wonderful experience! 💗✨",
  },
  {
    initial: "V",
    name: "vignesh",
    details: "3 reviews",
    date: "1 year ago",
    message:
      "Fantastic photographers, they do creative shoots well, personally I experienced the best studio in our home Town Aruppukkottai was TakeOkay studios. 👌 👍",
  },
  {
    initial: "S",
    name: "Surya",
    details: "3 reviews · 16 photos",
    date: "a year ago",
    message:
      "I had the pleasure of working with Take Okay Studios for my wife's baby shower, and I couldn't be more impressed with their work. From the moment I received the photos, I was absolutely blown away. The quality and creativity of each shot exceeded my expectations, capturing every beautiful moment in such a unique and heartfelt way. The photos are more than just pictures—they're memories we will cherish forever. The team at Take Okay Studios was professional, friendly, and truly talented. If you're looking for a photographer who can bring your special moments to life, I highly recommend Take Okay Studios in Aruppukottai. Thank you for making our day unforgettable!",
  },
];

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=take+okay+studios#lrd=0x3b01310047756dcd:0x2a728b5140365ad1,1";

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    shootType: "Wedding Photography",
    eventDate: "",
    location: "",
    message: "",
  });

  const openEnquiryForm = () => {
    setFormMessage("");
    setIsFormOpen(true);
  };

  const closeEnquiryForm = () => {
    if (isSending) return;
    setIsFormOpen(false);
    setFormMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSending(true);
    setFormMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send enquiry.");
      }

      setFormMessage("Your enquiry has been sent successfully!");

      setFormData({
        name: "",
        phone: "",
        shootType: "Wedding Photography",
        eventDate: "",
        location: "",
        message: "",
      });
    } catch (error) {
      setFormMessage(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main>
      {/* NAVBAR */}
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
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <a
            href="https://www.instagram.com/takeokay.studios/"
            target="_blank"
            rel="noreferrer"
            style={{ color: "inherit", display: "flex", alignItems: "center" }}
            title="Follow us on Instagram"
          >
            <Camera size={22} />
          </a>

          <button
            type="button"
            className="nav-button"
            onClick={openEnquiryForm}
          >
            Let's Talk
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="eyebrow">
            TAKE OKAY STUDIOS · ARUPPUKKOTTAI
          </p>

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

      {/* ABOUT */}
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

            <p className="small-heading">
              EVERY MOMENT DESERVES A STORY
            </p>

            <h2>
              Turning Moments
              <br />
              Into <em>Memories.</em>
            </h2>

            <p className="about-description">
              At TakeOkay Studios, we believe every moment is worth
              remembering. We capture genuine emotions, beautiful
              celebrations and unforgettable stories through our lens.
            </p>

            <p className="about-description">
              From traditional weddings to modern candid photography,
              our goal is to turn your precious moments into memories
              you can cherish forever.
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

      {/* GALLERY */}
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
          {services.map((service) => {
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

                <button
                  type="button"
                  className="enquire-button"
                  onClick={() => {
                    setFormData((previous) => ({
                      ...previous,
                      shootType: service.title,
                    }));
                    openEnquiryForm();
                  }}
                >
                  ENQUIRE NOW <ArrowUpRight size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* GOOGLE REVIEWS */}
      <section className="reviews-section" id="reviews">
        <div className="section-label centered">
          <span></span>
          CLIENT EXPERIENCES
          <span></span>
        </div>

        <h2>
          What Our Clients <em>Say.</em>
        </h2>

        <p className="reviews-description">
          Real experiences. Genuine happiness. Beautiful memories.
        </p>

        <div className="reviews-rating">
          <strong>★★★★★</strong>
          <span>Google Customer Reviews</span>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <div className="review-top">
                <div className="review-avatar">
                  {review.initial}
                </div>

                <div>
                  <h3>{review.name}</h3>
                  <span>{review.details}</span>
                </div>
              </div>

              {/* Modified for correct alignment */}
              <div className="review-stars-wrapper">
                <div className="review-stars">★★★★★</div>
                <span className="review-date">
                  {review.date}
                </span>
              </div>

              <p>{review.message}</p>

              <div className="review-verified">
                <span>✓</span> Google Review
              </div>
            </div>
          ))}
        </div>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noreferrer"
          className="google-reviews-button"
        >
          Read All Google Reviews <ArrowUpRight size={16} />
        </a>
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

        <p>
          Have a special moment coming up? Let's make it unforgettable.
        </p>

        <button
          type="button"
          className="gold-button"
          onClick={openEnquiryForm}
        >
          Book Your Photography <ArrowUpRight size={16} />
        </button>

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
      </footer>

      {/* WHATSAPP FLOATING ICON */}
      <a
        href="https://wa.me/918015973383"
        target="_blank"
        rel="noreferrer"
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          backgroundColor: "#25D366",
          color: "white",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          zIndex: 1000,
          textDecoration: "none",
        }}
        title="Chat on WhatsApp"
      >
        <MessageCircle size={32} />
      </a>

      {/* ENQUIRY POPUP */}
      {isFormOpen && (
        <div
          className="enquiry-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeEnquiryForm();
            }
          }}
        >
          <div
            className="enquiry-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
          >
            <div className="enquiry-header">
              <div>
                <h2 id="enquiry-title">
                  Photography Enquiry
                </h2>

                <p>
                  Fill in your details and let's plan your shoot.
                </p>
              </div>

              <button
                type="button"
                className="enquiry-close"
                onClick={closeEnquiryForm}
                aria-label="Close enquiry form"
                disabled={isSending}
              >
                <X size={22} />
              </button>
            </div>

            <form
              className="enquiry-form"
              onSubmit={handleSubmit}
            >
              <label>
                Name <span>*</span>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Mobile or WhatsApp Number <span>*</span>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9+\s()-]{7,18}"
                  title="Please enter a valid phone number."
                  required
                />
              </label>

              <label>
                Photoshoot Type <span>*</span>

                <select
                  name="shootType"
                  value={formData.shootType}
                  onChange={handleChange}
                  required
                >
                  <option>Wedding Photography</option>
                  <option>Pre-Wedding Shoots</option>
                  <option>Candid Photography</option>
                  <option>Portrait Photography</option>
                  <option>Events Photography</option>
                  <option>Other Photography Enquiry</option>
                </select>
              </label>

              <div className="enquiry-two-columns">
                <label>
                  Event Date

                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Event Location

                  <input
                    type="text"
                    name="location"
                    placeholder="Enter location"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <label>
                Message <small>(Optional)</small>

                <textarea
                  name="message"
                  rows="3"
                  placeholder="Tell us about your photography requirements..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </label>

              {formMessage && (
                <p
                  className={
                    formMessage.includes("successfully")
                      ? "enquiry-success"
                      : "enquiry-error"
                  }
                  role="status"
                >
                  {formMessage}
                </p>
              )}

              {/* Submit Button (Aligned) */}
              <button
                type="submit"
                className="enquiry-submit"
                disabled={isSending}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {isSending ? "Sending..." : "Send Enquiry"}
                {!isSending && <ArrowUpRight size={18} style={{ marginTop: '-2px' }} />}
              </button>

              <p className="enquiry-note">
                Your details will only be used to contact you about
                your enquiry.
              </p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}