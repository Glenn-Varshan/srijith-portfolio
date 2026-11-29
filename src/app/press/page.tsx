"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Download,
  FileText,
  Images,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  FileArchive,
} from "lucide-react";

const galleryImages = [
  {
    src: "/press/gallery/photo-1.JPG",
    alt: "Srijith Poosarla performing at Upstairs With Us, a Carnatic Baithak in Delhi, October 2025",
    caption: "Upstairs With Us | Carnatic Baithak | Delhi (Oct 2025)",
  },
  {
    src: "/press/gallery/photo-2.JPG",
    fit: "contain",
    alt: "Srijith Poosarla at Samvād, Black Box Theatre, Ashoka University, November 2025",
    caption: "Samvād | Black Box Theatre | Ashoka University (Nov 2025)",
  },
  {
    src: "/press/gallery/photo-3.JPG",
    fit: "contain",
    alt: "Srijith Poosarla at the Battle of Bands Finals, Amphitheatre, Ashoka University, April 2026",
    caption: "Battle of Bands Finals | Amphitheatre | Ashoka University (Apr 2026)",
  },
  {
    src: "/press/gallery/photo-4.JPG",
    alt: "Srijith Poosarla performing at the EMBO Neuroscience of Sleep Conference, India Habitat Centre, New Delhi, March 2025",
    caption: "EMBO Neuroscience of Sleep Conference | India Habitat Centre, New Delhi (Mar 2025)",
  },
  {
    src: "/press/gallery/photo-5.JPG",
    alt: "Srijith Poosarla at the Alankar Showcase, Dr Reddy's Auditorium, Ashoka University, April 2026",
    caption: "Alankar Showcase | Dr Reddy's Auditorium | Ashoka University (Apr 2026)",
  },
  {
    src: "/press/gallery/photo-6.JPG",
    alt: "Srijith Poosarla at the BraiNDy Cognitive Neuroscience Conference, Black Box Theatre, Ashoka University, December 2024",
    caption: "BraiNDy Cognitive Neuroscience Conference | Black Box Theatre | Ashoka University (Dec 2024)",
  },
];

const downloads = [
  {
    title: "Download Resume",
    description: "Professional background and artistic experience.",
    format: "PDF DOCUMENT",
    href: "/press/srijith-resume.pdf",
    icon: FileText,
  },
  {
    title: "Technical Rider",
    description: "Stage setup, audio equipment and technical requirements.",
    format: "PDF DOCUMENT",
    href: "/press/technical-rider.pdf",
    icon: FileText,
  },
  {
    title: "Professional Photos",
    description: "High-resolution photographs for media and publicity.",
    format: "ZIP ARCHIVE",
    href: "/press/professional-photos.zip",
    icon: Images,
  },
  {
    title: "Full Press Kit",
    description: "All official press materials in one convenient archive.",
    format: "ZIP ARCHIVE",
    href: "/press/full-press-kit.zip",
    icon: FileArchive,
  },
];

export default function PressPage() {
  const [activeImage, setActiveImage] = useState(0);

  const previousImage = () => {
    setActiveImage((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setActiveImage((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  return (
    <main className="bg-bg text-ink">

      
        {/* PAGE INTRO */}
        <section className="px-6 pb-12 pt-40 text-center md:px-16 md:pb-16">
          <h1 className="font-heading text-4xl tracking-wide md:text-6xl">
            Electronic Press Kit
          </h1>
          <div className="mx-auto mt-7 h-px w-20 bg-ink/60" />
        </section>


      {/* BIOGRAPHY AND DOWNLOADS */}
      <section
        id="biography"
        className="px-6 py-12 md:px-16 md:py-16"
      >
        <div className="mx-auto grid w-full max-w-5xl gap-12 lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT: BIOGRAPHY */}
          <div className="rounded-3xl bg-ink p-8 text-bg md:p-12">
            <h2 className="mt-5 font-heading text-3xl md:text-4xl">
              Srijith Poosarla
            </h2>

            <div className="mt-8 space-y-5 text-md leading-8 text-bg/80">
              <p>
                Srijith Poosarla is a Carnatic mandolinist from Chennai and a student of the legendary Vidwan U. Rajesh. 
                He strives to carry forward the traditions of this style with sincerity, while bringing classical, folk and contemporary music into one sonic identity. 
                
              </p>

              <p>
                He has performed at respected venues and sabhas such as Bharat Mandapam, the India Habitat Centre, the Indian Fine Arts Society and Sri Parthasarathy Swami Sabha.
                He collaborates across dance, spoken word and fusion, performing in many languages alongside a wide range of instruments. 
                Rooted in raga but unbound by genre, he plays with classical depth and a performer’s warmth.
              </p>
            </div>
          </div>

          {/* RIGHT: DOWNLOADS */}
          <div className="rounded-3xl border-2 border-panel bg-deep p-8 md:p-10">
            <h2 className="mt-5 font-heading text-3xl md:text-4xl">
              Downloads
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted">
              Official documents and media resources for
              publications, event organisers and collaborators.
            </p>

            <div className="mt-8 flex flex-col">
              {downloads.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    download
                    className="group flex items-center justify-between gap-4 border-b border-line py-5 transition-colors hover:border-accent"
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        size={23}
                        strokeWidth={1.4}
                        className="shrink-0 text-ink"
                      />

                      <div>
                        <h3 className="text-sm tracking-wide transition-colors group-hover:text-accent">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-xs text-muted/80">
                          {item.format}
                        </p>
                      </div>
                    </div>

                    <Download
                      size={18}
                      className="shrink-0 text-accent transition-transform group-hover:translate-y-1"
                    />
                  </a>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* PHOTO GALLERY */}
              <section className="mx-auto mb-28 mt-24 w-full max-w-4xl px-6 md:mb-36 md:px-6">
          <div className="mb-12">
            <h2 className="mt-4 font-heading text-3xl md:text-5xl">
              Photo Gallery
            </h2>

            <p className="mt-4 text-sm text-muted">
              A collection of photographs from Srijith's musical journey.
            </p>
          </div>

          {/* MAIN CAROUSEL */}
          <div className="group relative mx-auto w-full max-w-4xl">
            {/* Fixed frame, same size for every photo. Landscape photos fill it;
                portrait photos are shown whole over a blurred copy of themselves */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-deep md:aspect-[3/2]">
              {galleryImages[activeImage].fit === "contain" && (
                <Image
                  key={galleryImages[activeImage].src + "-bg"}
                  src={galleryImages[activeImage].src}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="64px"
                  className="scale-125 object-cover blur-2xl brightness-[0.55]"
                />
              )}
              <Image
                key={galleryImages[activeImage].src}
                src={galleryImages[activeImage].src}
                alt={galleryImages[activeImage].alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 896px"
                className={
                  galleryImages[activeImage].fit === "contain"
                    ? "object-contain object-center"
                    : "object-cover object-center"
                }
              />
            </div>

            <button
              onClick={previousImage}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white/80 opacity-60 transition-all duration-300 hover:bg-accent hover:text-bg hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:opacity-0 md:group-hover:opacity-100 md:left-6"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={nextImage}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white/80 opacity-60 transition-all duration-300 hover:bg-accent hover:text-bg hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:opacity-0 md:group-hover:opacity-100 md:right-6"
            >
              <ChevronRight size={20} />
            </button>
          </div>

        {/* CAPTION AND INDICATORS */}
        <div className="mt-5 flex items-center justify-between">
          <p className="text-lg text-ink md:text-xl">
            {galleryImages[activeImage].caption}
          </p>

          <div className="flex gap-2">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                onClick={() => setActiveImage(index)}
                aria-label={`View photograph ${index + 1}`}
                aria-current={activeImage === index ? "true" : undefined}
                className={`h-1.5 w-6 transition-colors ${
                  activeImage === index
                    ? "bg-accent"
                    : "bg-line hover:bg-accent/60"
                }`}
              />
            ))}
          </div>
        </div>
        </section>

      {/* ENQUIRIES */}
      <section className="px-6 pb-28 pt-4 md:px-16">
        <div className="mx-auto max-w-4xl border-2 border-panel rounded-3xl bg-deep px-6 py-16 text-center text-bg md:px-16">
        <p className="text-xs tracking-[0.3em] text-muted/80">
          MEDIA & BOOKING ENQUIRIES
        </p>

        <h2 className="mt-5 font-heading text-3xl text-muted/80 md:text-5xl">
          Let's work together.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted/80">
          For interviews, publications, performances and collaborations,
          please get in touch.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-flex items-center gap-3 rounded-lg bg-accent px-8 py-4 text-xs font-bold tracking-[0.2em] text-bg transition-colors hover:bg-bg hover:text-ink"
        >
          CONTACT
          <ArrowUpRight size={16} />
        </a>
        </div>
      </section>

    </main>
  );
}