import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/PrivacyPolicyPage.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Privacy Policy page (/privacy-policy) styled after MadeByShape's
 * 2-column legal layout with Firevy.Co Software Solutions content
 * and GSAP + ScrollTrigger text reveal animations.
 */
export default function PrivacyPolicyPage() {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const el = pageRef.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .from(".mbs-privacy-eyebrow", {
          y: 18,
          opacity: 0,
          duration: 0.55,
        })
        .from(
          ".mbs-privacy-title",
          {
            y: 36,
            opacity: 0,
            duration: 0.75,
          },
          "-=0.35",
        )
        .from(
          ".mbs-privacy-lead",
          {
            y: 28,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.55",
        )
        .from(
          ".mbs-privacy-intro",
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.45",
        );

      const sections = gsap.utils.toArray(".mbs-privacy-section", el);
      sections.forEach((section) => {
        const children = section.querySelectorAll("h2, h3, p, li");
        gsap.from(children, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="mbs-privacy-page" id="privacy-policy" ref={pageRef}>
      <div className="mbs-privacy-container">
        <div className="mbs-privacy-left">
          <div className="mbs-privacy-eyebrow">
            <span className="mbs-privacy-dot" aria-hidden="true" />
            <span>The boring legal stuff</span>
          </div>
          <h1 className="mbs-privacy-title">Privacy Policy</h1>
        </div>

        <div className="mbs-privacy-right">
          <h2 className="mbs-privacy-lead">
            Because your privacy is important to us.
          </h2>
          <p className="mbs-privacy-intro">
            Firevy.Co Software Solutions (&ldquo;we,&rdquo; &ldquo;our,&rdquo;
            &ldquo;us&rdquo;) respects your privacy and is committed to
            protecting the personal information you share with us. This Privacy
            Policy explains how we collect, use, disclose, and safeguard your
            information when you interact with our website, services, and
            communication tools (including messaging services such as MMlite by
            Meta).
          </p>

          <div className="mbs-privacy-section">
            <h2>1. Information We Collect</h2>
            <p>We may collect the following types of information:</p>

            <h3>1.1 Personal information you provide voluntarily</h3>
            <p>
              Name, email address, phone number, company name, job title.
              Message content sent via contact forms, proposals, or messaging
              services. Any other information you choose to provide.
            </p>

            <h3>1.2 Automatically Collected Information</h3>
            <p>
              IP address, browser type, device information, operating system,
              and pages visited on our website. Cookies and tracking
              technologies used to enhance website experience and analyze
              performance.
            </p>

            <h3>1.3 Client &amp; Project Data</h3>
            <p>
              Confidential project requirements, specifications, codebases,
              APIs, and design files shared under mutual Non-Disclosure
              Agreements (NDAs).
            </p>
          </div>

          <div className="mbs-privacy-section">
            <h2>2. How We Use Your Information</h2>
            <p>
              We use collected information for legitimate business purposes,
              including:
            </p>
            <ul>
              <li>
                To respond to your project inquiries, deliver tailored software
                proposals, and provide technical consultations.
              </li>
              <li>
                To execute and manage software development, mobile apps,
                enterprise cloud systems, and dedicated team contracts.
              </li>
              <li>
                To ensure data security, prevent fraud, and comply with
                international legal obligations (including GDPR, HIPAA, and ISO
                27001).
              </li>
              <li>
                To optimize our website performance, test functionality, and
                improve customer experience.
              </li>
            </ul>
          </div>

          <div className="mbs-privacy-section">
            <h2>3. Information Sharing &amp; Third Parties</h2>
            <p>
              We do not sell, rent, or trade your personal or business data. We
              only share information under strict confidentiality:
            </p>
            <ul>
              <li>
                Service Providers: Trusted infrastructure and cloud providers
                (AWS, Google Cloud, Azure) under strict Data Processing
                Agreements (DPAs).
              </li>
              <li>
                Legal Compliance: When required by applicable law, regulatory
                audit, or valid legal proceedings.
              </li>
            </ul>
          </div>

          <div className="mbs-privacy-section">
            <h2>4. Bank-Grade Security &amp; Non-Disclosure</h2>
            <p>
              All submitted project details, technical documentation, and
              intellectual property are protected under bank-grade TLS
              encryption protocols, strict Non-Disclosure Agreements (NDAs), and
              ISO 27001-certified information security controls.
            </p>
          </div>

          <div className="mbs-privacy-section">
            <h2>5. Your Data Rights</h2>
            <p>
              You have the right to access, rectify, delete, or restrict the
              processing of your personal data at any time. To exercise these
              rights, please contact our data protection team.
            </p>
          </div>

          <div className="mbs-privacy-section">
            <h2>6. Contact Us</h2>
            <p>
              If you have questions or concerns regarding this Privacy Policy,
              please reach out to us:
            </p>
            <p>
              Email: <a href="mailto:contact@firevy.co">contact@firevy.co</a>
              <br />
              Phone: <a href="tel:+919429709662">+91-942-970-9662</a>
              <br />
              Address: 2nd Floor , Opp. Vishal Nagar Society , Katargam, Surat -
              395004.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
