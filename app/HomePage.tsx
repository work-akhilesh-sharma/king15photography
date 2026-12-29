"use client";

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
    </div>
  );
}
