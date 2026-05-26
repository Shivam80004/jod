'use client'

import { useEffect, useRef } from 'react'
import { certifications } from '@/lib/data/company'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CertBadge } from '@/components/ui/CertBadge'
import Image from 'next/image'
import { gsap, ScrollTrigger } from '@/lib/gsap/gsapConfig'
// import logo from '@/public/images/jod-logo-1.png'

export function CertificationsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Document PDFs displayed below the certification badges
  const docs = [
    { name: 'IEC-OF-JOD .pdf', path: '/docs/IEC-OF-JOD .pdf', thumb: "/images/cirt-1.png" },
    // { name: 'JOD-GST-CERTIFICATE .pdf', path: '/docs/JOD-GST-CERTIFICATE .pdf' },
    // { name: 'JOD-GUMASTA .pdf', path: '/docs/JOD-GUMASTA .pdf' },
    // { name: 'Jod-Mandi-license .pdf', path: '/docs/Jod-Mandi-license .pdf' },
    { name: 'Registration-cum Membership Certificate.pdf', path: '/docs/Registration-cum Membership Certificate.pdf', thumb: "/images/cirt-2.png" },
    // { name: 'jod-overseas-Udyam-Registration-Certificate.pdf', path: '/docs/jod-overseas-Udyam-Registration-Certificate.pdf' },
  ];
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const badges = containerRef.current?.querySelectorAll('.cert-badge');
      if (!badges) return;

      gsap.from('.cert-badge', {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      });
      gsap.from('.doc-card', {
        scale: 0.8,
        opacity: 0,
        stagger: 0.08,
        duration: 0.6,
        ease: 'back.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          once: true,
        },
      });
    });


    return () => ctx.revert();
  }, []);

  // Document PDFs displayed below the certification badges
  // const docs = [
  //   { name: 'IEC-OF-JOD .pdf', path: '/docs/IEC-OF-JOD .pdf' },
  //   { name: 'JOD-GST-CERTIFICATE .pdf', path: '/docs/JOD-GST-CERTIFICATE .pdf' },
  //   { name: 'JOD-GUMASTA .pdf', path: '/docs/JOD-GUMASTA .pdf' },
  //   { name: 'Jod-Mandi-license .pdf', path: '/docs/Jod-Mandi-license .pdf' },
  //   { name: 'Registration-cum Membership Certificate.pdf', path: '/docs/Registration-cum Membership Certificate.pdf' },
  //   { name: 'jod-overseas-Udyam-Registration-Certificate.pdf', path: '/docs/jod-overseas-Udyam-Registration-Certificate.pdf' },
  // ];

  return (
    <section className="py-9 md:py-24 bg-gold-light/10" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <SectionLabel>Trust & Compliance</SectionLabel>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-ebony mt-3">
            Certifications
          </h2>
          <p className="text-ebony max-w-2xl mx-auto mt-4">
            Our commitment to quality is backed by international certifications
          </p>
        </div>

        {/* PDF Documents Section */}
        <div className="mt-12">
          <div className="grid grid-cols-2 gap-4">
            {docs.map((doc) => (
              <a key={doc.name} href={doc.path} target="_blank" rel="noopener noreferrer" className="doc-card p-4 bg-white/10 backdrop-blur-lg border border-white/20 shadow-md transition-shadow duration-300">
                <div className="flex items-center space-x-3">
                  <Image src={doc.thumb} alt={doc.name} width={100} height={100} className="w-auto h-auto rounded-lg object-cover" />

                  {/* <span className="text-sm text-ebony truncate">{doc.name}</span> */}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
