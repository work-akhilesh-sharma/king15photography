"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

export default function HomePage() {
  const services = [
    {
      category: "Automotive",
      description: "Professional automotive photography.",
      image: "/services/IMG_6173.PNG",
    },
    {
      category: "Fitness / Gym",
      description: "Fitness, gym and athlete photography.",
      image: "/services/IMG_6172.PNG",
    },
    {
      category: "Small Businesses",
      description: "Creative photography for growing businesses.",
      image: "/services/IMG_6171.PNG",
    },
    {
      category: "Product Shoot",
      description: "Professional photography for all types of products.",
      image: "/services/IMG_6170.PNG",
    },
    {
      category: "Podcasts",
      description: "Podcast and studio photography.",
      image: "/services/IMG_6169.PNG",
    },
    {
      category: "Makeup Portfolio",
      description: "Professional makeup and beauty portfolios.",
      image: "/services/IMG_6168.PNG",
    },
    {
      category: "Architecture",
      description: "Architectural and interior photography.",
      image: "/services/IMG_6166.PNG",
    },
    {
      category: "Personal Branding",
      description: "Photography that builds your personal identity.",
      image: "/services/IMG_6180.PNG",
    },
    {
      category: "Sports Photography",
      description:
        "LBW, replay, umpire and other custom services are also available.",
      image: "/services/cricket_professional_shoot.png",
    },
  ];

  
  const clients = [
    {
      id: 1,
      name: "Kwabey",
      logo: "/clients/0x0.png",
    },
    {
      id: 2,
      name: "Anytime Fitness",
      logo: "/clients/anytime_fitness.png",
    },
    {
      id: 3,
      name: "APML",
      logo: "/clients/apml.jpeg",
    },
    {
      id: 4,
      name: "Mission Fitness",
      logo: "/clients/IMG_0520.JPG.jpeg",
    },
    {
      id: 5,
      name: "Axisrayz",
      logo: "/clients/IMG_5572.JPG.jpeg",
    },
    {
      id: 6,
      name: "Eicher",
      logo: "/clients/eicher.png",
    },
    {
      id: 7,
      name: "Bharat Petroleum",
      logo: "/clients/Bharat-Petroleum-emblem.png",
    },
    {
      id: 8,
      name: "DXT Trades",
      logo: "/clients/BEBO1169.PNG",
    },
  ];
  /*
  The shoot experience was excellent. The team was
              professional, creative, punctual, and easy to work with.
              Highly recommended for their quality, dedication, and
              seamless execution.
  */

  const testimonials = [
    {
      name: "Mr. Vishal Kwatra",
      role: "Director, Anytime Fitness",
      review:
        "The shoot experience was excellent. The team was professional, creative, punctual, and easy to work with. Highly recommended for their quality, dedication, and seamless execution.",
      project: "Brand Photography",
    },
    {
      name: "Mr. Ramesh Agarwal",
      role: "Managing Director, Agarwal Packers and Movers Ltd.",
      review:
        "Working with this team was a seamless experience. They understood our brand perfectly and captured the essence of APML (Agarwal Packers and Movers) with professionalism. The final visuals beautifully reflected our commitment to trust, reliability, and excellence, making the entire project impactful and engaging.",
      project: "Brand Photography",
    },
    {
      name: "Mr. Himanshu Gupta",
      role: "Bharat Petroleum Corporation Limited",
      review:
        "Working with the King15 team was a seamless experience. Their creativity, professionalism, attention to detail, and execution delivered high-quality visuals that perfectly captured our brand and vision.",
      project: "Brand Photography",
    },
  ];

  return (
    <div className={styles.page}>

      {/* HOME HERO */}
      <section className={styles.hero}>
        <div className={styles.background} />

        <div className={styles.overlay}>

          <Link href="/contact" className={styles.contactRight}>
              <span>HOW TO FIND ME</span>
              <strong>CONTACT ME</strong>
          </Link>

          <Link href="/services" className={styles.exploreRight}>
              <span>MY PHOTO PORTFOLIO</span>
              <strong>EXPLORE WORKS</strong>
          </Link>

        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className={styles.servicesSection}>

        <div className={styles.servicesHeader}>
          <span className={styles.sectionLabel}>
            WHAT WE DO
          </span>

          <h2>Our Services</h2>

          <p>
            Professional photography and creative visual
            solutions for brands, businesses and individuals.
          </p>
        </div>

        <div className={styles.servicesGrid}>

          {services.map((service, index) => (
            <Link
              href="/services"
              className={styles.serviceCard}
              key={service.category}
            >
              <div className={styles.serviceImageWrapper}>
                <img
                  src={service.image}
                  alt={service.category}
                  className={styles.serviceImage}
                  loading="lazy"
                />

                <span className={styles.serviceNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={styles.serviceContent}>
                <h3>{service.category}</h3>
                <p>{service.description}</p>
                <span className={styles.serviceExplore}>
                  EXPLORE SERVICE ↗
                </span>
              </div>
            </Link>
          ))}

        </div>
      </section>


  {/* CLIENTS SECTION */}
  <section className={styles.clientsSection}>

    <div className={styles.servicesHeader}>
      <span className={styles.sectionLabel}>
        TRUSTED COLLABORATIONS
      </span>

      <h2>Our Clients</h2>

      <p>
        Building creative partnerships through photography,
        storytelling and visual experiences.
      </p>
    </div>

    <div className={styles.clientsGrid}>
      {clients.map((client, index) => (
        <div className={styles.clientCard} key={client.name + index}>
          <span className={styles.clientNumber}>
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* <h3>{client.name}</h3> */}

          {/* <p>{client.category}</p> */}
          <Image
              src={client.logo}
              alt={`${client.name} logo`}
              fill
              sizes="(max-width: 480px) 42vw,
                    (max-width: 768px) 28vw,
                    (max-width: 1200px) 22vw,
                    18vw"
              className={styles.clientLogo}
            />
        </div>
      ))}
    </div>

  </section>


  {/* TESTIMONIALS SECTION */}
  <section className={styles.testimonialsSection}>

    <div className={styles.servicesHeader}>
      <span className={styles.sectionLabel}>
        KIND WORDS
      </span>

      <h2>Client Testimonials</h2>

      <p>
        Every project tells a story. Here is what our clients
        have to say about working with us.
      </p>
    </div>

    <div className={styles.testimonialsGrid}>

      {testimonials.map((testimonial, index) => (
        <article
          className={styles.testimonialCard}
          key={index}
        >

        <span className={styles.quoteMark}>“</span>

        <p className={styles.testimonialReview}>
          {testimonial.review}
        </p>

        <div className={styles.testimonialDivider} />

        <div className={styles.testimonialFooter}>
          <div>
            <h3>{testimonial.name}</h3>
            <span>{testimonial.role}</span>
          </div>

          <span className={styles.testimonialProject}>
            {testimonial.project}
          </span>
        </div>

        <span className={styles.testimonialNumber}>
          {String(index + 1).padStart(2, "0")}
        </span>

        </article>
      ))}

    </div>

    </section>

    </div>
  );
}
