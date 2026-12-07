"use client";

import Image, { getImageProps } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { galleryImages } from "@/data/gallery";
import { futureItems, podcastItems, pressItems } from "@/data/content";

type PhotoSource = {
  src: string;
  width: number;
  height: number;
};

function ResponsivePhoto({
  alt,
  className,
  pictureClassName,
  desktop,
  mobile,
  loading,
}: {
  alt: string;
  className: string;
  pictureClassName: string;
  desktop: PhotoSource;
  mobile: PhotoSource;
  loading: "eager" | "lazy";
}) {
  const imageOptions = { alt, quality: 85, sizes: "100vw" };
  const { props: desktopProps } = getImageProps({ ...imageOptions, ...desktop });
  const { props: mobileProps } = getImageProps({ ...imageOptions, ...mobile });

  return (
    <picture className={pictureClassName}>
      <source
        media="(min-width: 901px)"
        srcSet={desktopProps.srcSet}
        sizes={desktopProps.sizes}
      />
      <img
        {...mobileProps}
        alt={alt}
        className={className}
        loading={loading}
      />
    </picture>
  );
}

function galleryImageSizes(index: number) {
  if (index >= 8) {
    return "(max-width: 900px) calc(100vw - 48px), 21vw";
  }

  const desktopSize = [1, 2, 4, 7].includes(index) ? "48vw" : "34vw";
  return `(max-width: 560px) calc(100vw - 48px), (max-width: 900px) calc(50vw - 24px), ${desktopSize}`;
}

const navItems = [
  ["HOME", "home"],
  ["ABOUT", "about"],
  ["PROJECTS", "projects"],
  ["PHOTOS", "photos"],
  ["PRESS", "press"],
  ["CONTACT", "contact"],
] as const;

const socialProfiles = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/nomzia_b/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.5" cy="6.5" r="1" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@nomzia_b",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/nomzia_b",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/NomziBistline/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@nomzia_b",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Threads",
    href: "https://www.threads.com/@nomzia_b",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z" />
      </svg>
    ),
  },
] as const;

export function NomziaSite() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: [0.05, 0.25, 0.5] },
    );

    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
      if (event.key === "ArrowLeft") setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="wordmark" href="#home" aria-label="NOMZIA home">NOMZIA</a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a className={activeSection === id ? "active" : ""} key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <button
          className={`menu-button ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {navItems.map(([label, id], index) => (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <span>0{index + 1}</span>{label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        <section id="home" className="hero">
          <Image
            src="/img/3.jpg"
            alt="Cinematic portrait of Naomi Bistline"
            fill
            sizes="100vw"
            quality={85}
            loading="eager"
            className="hero-image"
          />
          <div className="hero-shade" />
          <motion.div
            className="hero-content"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow">Speaking, press, and business inquiries.</p>
            <h1>NOMZIA</h1>
            <p className="hero-intro">Naomi Bistline &apos;Nomz&apos;</p>
            <div className="hero-actions">
              <a className="text-link" href="#about">Explore my story <span>↘</span></a>
              <a className="outline-button" href="#contact">Business inquiries</a>
            </div>
          </motion.div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About">
            <span>Scroll</span><i />
          </a>
        </section>

        <section id="about" className="about section-pad">
          <motion.div className="section-heading" {...reveal}>
            <p>01 / About</p>
            <h2>ABOUT</h2>
          </motion.div>
          <div className="about-grid">
            <motion.div className="about-image" {...reveal}>
              <Image
                src="/img/5.jpg"
                alt="Naomi Bistline in a dark studio portrait wearing a patterned outfit"
                fill
                sizes="(max-width: 900px) calc(100vw - 48px), 45vw"
                quality={85}
              />
              <span className="image-index">01</span>
            </motion.div>
            <motion.div className="about-copy" {...reveal}>
              <p className="about-kicker">Creative presence · On screen · Beyond</p>
              <h3>Her story. Her voice. Her own path.</h3>
              <p>
                Nomzia &quot;Nomz&quot; grew up in &quot;Short Creek,&quot; the border towns of Hildale,
                Utah, and Colorado City, Arizona. She has since changed her name to Nomzia.
              </p>
              <p>
                Nomz speaks from what she lived through: leaving a high-control society,
                telling her truth to the public, and building a life of her own. She has
                begun her journey in entertainment, working with vocal coaches and spending
                her time singing, writing, and modeling.
              </p>
              <article className="music-feature" aria-labelledby="music-feature-title">
                <div className="music-feature-image">
                  <Image
                    src="/img/survive.jpg"
                    alt="Close-up from the Survive official music video"
                    fill
                    sizes="(max-width: 350px) 112px, (max-width: 560px) calc(38vw - 18px), (max-width: 900px) 220px, 180px"
                    quality={85}
                  />
                </div>
                <div className="music-feature-content">
                  <p className="music-feature-category">PREMIERE | OFFICIAL MUSIC VIDEO</p>
                  <h4 id="music-feature-title">Survive</h4>
                  <p className="music-feature-artist">NOMZ</p>
                  <a
                    className="music-feature-link"
                    href="https://www.youtube.com/watch?v=cll50BOMNng"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span aria-hidden="true">▶</span> WATCH ON YOUTUBE
                  </a>
                </div>
              </article>
              <a className="text-link" href="#projects">View selected work <span>↘</span></a>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="project-feature">
          <ResponsivePhoto
            alt="Naomi Bistline in an editorial studio portrait"
            className="project-image"
            pictureClassName="project-picture"
            desktop={{ src: "/img/4.jpg", width: 1600, height: 1200 }}
            mobile={{ src: "/img/1.jpg", width: 1200, height: 1600 }}
            loading="lazy"
          />
          <div className="project-overlay" />
          <motion.div className="project-copy" {...reveal}>
            <p className="eyebrow">Documentary series</p>
            <h2>TRUST ME:<br /><em>The False Prophet</em></h2>
            <p>
              Nomz appears in the Netflix documentary series <em>Trust Me: The False
              Prophet</em> (2026), directed by Rachel Dretzin. The four-part series follows
              the exposure of Samuel Bateman, a self-proclaimed prophet in a breakaway FLDS
              group.
            </p>
            <p>
              Nomz is the only one of Bateman&apos;s wives who agreed to be interviewed on
              camera. She and Moretta Johnson were the only two of his adult wives who
              later testified against him.
            </p>
            <blockquote className="project-quote">
              “I&apos;m willing to put my pain and comfort aside in order to bring awareness.”
            </blockquote>
            <div className="project-links">
              <a
                className="project-link-card"
                href="https://www.netflix.com/title/81758532"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/img/trustme-thefalseprophet.webp"
                  alt=""
                  fill
                  sizes="(max-width: 900px) min(640px, 86vw), 320px"
                  quality={85}
                  className="project-link-image"
                />
                <span className="project-link-content">
                  <span className="project-link-title">Watch on Netflix</span>
                  <span className="project-link-subtitle">Trust Me: The False Prophet</span>
                </span>
              </a>
              <a
                className="project-link-card"
                href="https://www.netflix.com/tudum/articles/trust-me-the-false-prophet-naomi-nomz-bistline-interview"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/img/chistine-and-naomi.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 900px) min(640px, 86vw), 320px"
                  quality={85}
                  className="project-link-image tudum-interview-image"
                />
                <span className="project-link-content">
                  <span className="project-link-title">Read the Tudum Interview</span>
                  <span className="project-link-subtitle">Nomz Bistline Interview</span>
                </span>
              </a>
            </div>
          </motion.div>
        </section>

        <section id="photos" className="photos section-pad">
          <motion.div className="section-heading" {...reveal}>
            <p>03 / Photography</p>
            <h2>PHOTOS</h2>
          </motion.div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <motion.button
                type="button"
                className={`gallery-item gallery-item-${index + 1}`}
                key={image.src}
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open image: ${image.alt}`}
                {...reveal}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={galleryImageSizes(index)}
                  quality={85}
                />
                <span><b>{String(index + 1).padStart(2, "0")}</b><i>View</i></span>
              </motion.button>
            ))}
          </div>
        </section>

        <section id="press" className="press section-pad">
          <motion.div className="section-heading" {...reveal}>
            <p>04 / Press &amp; Media</p>
            <h2>IN THE PRESS</h2>
          </motion.div>
          <div className="media-categories">
            <motion.details id="podcasts" className="media-category" {...reveal}>
              <summary className="media-category-summary">
                <h3>Podcasts</h3>
              </summary>
              <p className="media-category-description">Interviews with Nomz.</p>
              <ul className="podcast-grid">
                {podcastItems.map((item) => (
                  <motion.li className="podcast-card" key={item.image} {...reveal}>
                    <div className="podcast-entry-main">
                      <Image
                        src={item.image}
                        alt=""
                        width={280}
                        height={280}
                        sizes="(max-width: 560px) 72px, 88px"
                        quality={85}
                        className="podcast-artwork"
                      />
                      <div className="podcast-entry-copy">
                        <p className="podcast-show">{item.show}</p>
                        <h4 className="podcast-episode">{item.episode}</h4>
                        <time className="media-date" dateTime={item.dateTime}>
                          {item.date}
                        </time>
                      </div>
                    </div>
                    <div className="podcast-platforms">
                      {item.platforms.map((platform) => (
                        <a
                          key={platform.label}
                          href={platform.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {platform.label}
                        </a>
                      ))}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.details>
            <motion.details id="press-media" className="media-category" {...reveal}>
              <summary className="media-category-summary">
                <h3>Press</h3>
              </summary>
              <p className="media-category-description">Interviews with Nomz.</p>
              <ul className="press-grid">
                {pressItems.map((item) => (
                  <li key={item.image}>
                    <motion.a
                      className="press-card"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...reveal}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        width={280}
                        height={280}
                        sizes="(max-width: 560px) 72px, 88px"
                        quality={85}
                        className="press-card-image"
                      />
                      <span className="press-card-copy">
                        <span className="press-publication">{item.publication}</span>
                        <span className="press-headline">{item.headline}</span>
                        <time className="media-date" dateTime={item.dateTime}>
                          {item.date}
                        </time>
                      </span>
                      <span className="press-arrow" aria-hidden="true">↗</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.details>
            <motion.details id="future" className="media-category" {...reveal}>
              <summary className="media-category-summary">
                <h3>Help Me Build My Future</h3>
              </summary>
              <ul className="future-grid">
                {futureItems.map((item) => (
                  <li key={item.platform}>
                    <motion.a
                      className="future-card"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...reveal}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        width={280}
                        height={280}
                        sizes="(max-width: 560px) 72px, 76px"
                        quality={85}
                        className="future-card-image"
                      />
                      <span className="future-card-copy">
                        <span className="future-platform">{item.platform}</span>
                        <span className="future-identifier">{item.identifier}</span>
                      </span>
                      <span className="press-arrow" aria-hidden="true">↗</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.details>
          </div>
        </section>

        <section id="contact" className="contact section-pad">
          <motion.div className="contact-top" {...reveal}>
            <p>05 / Contact</p>
            <h2>LET&apos;S<br /><em>CONNECT</em></h2>
          </motion.div>
          <motion.div className="contact-grid" {...reveal}>
            <div>
              <p className="contact-label">Business inquiries, Press &amp; collaborations</p>
              <p className="contact-support">For speaking, press, and business, write to</p>
              <a className="contact-email" href="mailto:nomziaofficial@nomzia.com">
                nomziaofficial@nomzia.com
              </a>
            </div>
            <div>
              <p className="contact-label">Social</p>
              <div className="social-links">
                {socialProfiles.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    aria-label={profile.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {profile.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer>
        <a className="footer-wordmark" href="#home">NOMZIA</a>
        <p>© 2026 Naomi Bistline</p>
        <nav aria-label="Footer navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="back-to-top" href="#home" aria-label="Back to top">↑</a>
      </footer>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photography lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button className="lightbox-close" type="button" aria-label="Close lightbox" onClick={() => setLightboxIndex(null)}>×</button>
            <button className="lightbox-arrow previous" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length); }}>←</button>
            <motion.div className="lightbox-image" key={galleryImages[lightboxIndex].src} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(event) => event.stopPropagation()}>
              <Image
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                fill
                sizes="(max-width: 900px) calc(100vw - 32px), (max-width: 1400px) 78vw, 1100px"
                quality={85}
              />
            </motion.div>
            <button className="lightbox-arrow next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % galleryImages.length); }}>→</button>
            <p className="lightbox-count">{String(lightboxIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
