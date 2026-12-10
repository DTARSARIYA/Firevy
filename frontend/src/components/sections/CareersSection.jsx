import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  ArrowDownRight,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  Coffee,
  Compass,
  Cpu,
  Globe,
  HeartPulse,
  Laptop,
  MapPin,
  Sparkles,
  TrendingUp,
  Upload,
  Users,
} from "lucide-react";
import { GooeyButton } from "../common/ShapePrimitives";
import teamImg from "../../assets/about/team.jpeg";
import cultureImg from "../../assets/about/our_culture.JPG";
import officeImg from "../../assets/studio-office.jpg";
import tushilImg from "../../assets/about/Tushil_mayani.JPG";
import yashImg from "../../assets/about/Yash_Mayani.JPG";
import "../../styles/ContactPage.css";
import "../../styles/CareersPage.css";

const WHY_ITEMS = [
  {
    icon: Compass,
    title: "Ownership & Autonomy",
    desc: "Work directly with founders and product leads without layers of bureaucracy. Your ideas shape real shipping decisions.",
  },
  {
    icon: Cpu,
    title: "Modern Tech Stack",
    desc: "Build with React, Next.js, Node.js, cloud-native APIs, and AI-assisted workflows on meaningful client & internal products.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    desc: "Weekly design & code critiques, mentorship, and an annual budget for courses, books, and certifications.",
  },
  {
    icon: Users,
    title: "Calm & Transparent",
    desc: "Sustainable 5-day work weeks, clear expectations, honest feedback, and a team that respects deep focus.",
  },
];

const OPEN_POSITIONS = [
  {
    n: "01",
    department: "Engineering",
    type: "Full-time",
    location: "Surat / Remote",
    title: "Frontend Engineer (React / Next.js)",
    desc: "Craft accessible, responsive web interfaces, interactive animations, and modular component systems with an eye for detail.",
    skills: ["React", "TypeScript", "GSAP / Motion", "CSS Architecture"],
  },
  {
    n: "02",
    department: "Engineering",
    type: "Full-time",
    location: "Surat / Remote",
    title: "Backend & API Engineer",
    desc: "Architect scalable REST/GraphQL APIs, database schemas, authentication flows, and resilient cloud deployments.",
    skills: ["Node.js", "PostgreSQL", "AWS / Docker", "System Design"],
  },
  {
    n: "03",
    department: "Design",
    type: "Full-time",
    location: "Surat / Hybrid",
    title: "Product & UI/UX Designer",
    desc: "Shape end-to-end digital product journeys from user flows and wireframes to polished design systems in Figma.",
    skills: ["Figma", "Design Systems", "Prototyping", "UX Research"],
  },
  {
    n: "04",
    department: "Engineering",
    type: "Full-time",
    location: "Surat / Remote",
    title: "Full-Stack Web Developer",
    desc: "Own end-to-end feature delivery across frontend, backend, and CMS/e-commerce integrations for fast-moving brands.",
    skills: ["React", "Node.js", "Next.js", "REST APIs"],
  },
  {
    n: "05",
    department: "Growth & QA",
    type: "Full-time",
    location: "Surat / Hybrid",
    title: "QA & Automation Specialist",
    desc: "Ensure rock-solid releases across web and mobile products with structured test plans and automated regression suites.",
    skills: ["Playwright", "Manual QA", "API Testing", "CI/CD"],
  },
];

const DEPARTMENTS = ["All", "Engineering", "Design", "Growth & QA"];

const HIRING_STEPS = [
  {
    n: "01",
    title: "Application Review",
    desc: "Share your portfolio, GitHub, or resume. Every application is reviewed personally by our engineering and design leads.",
    time: "Within 48 hours",
  },
  {
    n: "02",
    title: "Intro & Culture Chat",
    desc: "A relaxed 25-minute conversation to learn about your background, career goals, and how we work at Firevy.",
    time: "25 mins · Video / Studio",
  },
  {
    n: "03",
    title: "Practical Pairing",
    desc: "A focused, real-world task or portfolio walkthrough—no trick whiteboard puzzles or unpaid week-long assignments.",
    time: "45–60 mins",
  },
  {
    n: "04",
    title: "Offer & Onboarding",
    desc: "Transparent compensation discussion, clear role roadmap, and a smooth first-week onboarding with your mentor.",
    time: "Same-week decision",
  },
];

const BENEFITS = [
  {
    icon: Globe,
    title: "Flexible Hybrid & Remote",
    desc: "Collaborate from our Surat studio or work remotely with async-friendly schedules and core overlap hours.",
  },
  {
    icon: Sparkles,
    title: "Learning & Upskilling",
    desc: "Dedicated annual allowance for courses, conferences, books, and certifications to keep sharpening your craft.",
  },
  {
    icon: HeartPulse,
    title: "Health & Wellness",
    desc: "Comprehensive health coverage support and mental-health-friendly leave policies for you and your family.",
  },
  {
    icon: Laptop,
    title: "Modern Gear & Tools",
    desc: "Pro-grade workstations, licensed design & AI productivity tools, and ergonomic studio setups.",
  },
  {
    icon: Clock,
    title: "Paid Time Off & Holidays",
    desc: "Generous paid leave, festival holidays, and a guaranteed 5-day work week so you can recharge properly.",
  },
  {
    icon: Coffee,
    title: "Team Retreats & Offsites",
    desc: "Regular studio lunches, milestone celebrations, hack days, and annual team outings.",
  },
];

const LIFE_GALLERY = [
  {
    src: teamImg,
    alt: "Firevy team gathered together in the studio",
    caption: "All-hands & milestone celebrations at Firevy",
    tall: true,
  },
  {
    src: cultureImg,
    alt: "Firevy studio culture and collaboration",
    caption: "Daily collaboration & product sprints",
  },
  {
    src: officeImg,
    alt: "Firevy Surat workspace",
    caption: "Our sunlit studio space in Surat",
  },
  {
    src: tushilImg,
    alt: "Leadership and mentorship at Firevy",
    caption: "Open mentorship & design reviews",
  },
  {
    src: yashImg,
    alt: "Engineering and product craft at Firevy",
    caption: "Focused engineering & shared ownership",
  },
];

/**
 * Full Careers page section following the MadeByShape design system.
 */
export default function CareersSection() {
  const [selectedDept, setSelectedDept] = useState("All");
  const [resumeName, setResumeName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: "",
      portfolio: "",
      coverNote: "",
      privacy: false,
    },
  });

  const selectedRole = watch("role");

  const filteredRoles =
    selectedDept === "All"
      ? OPEN_POSITIONS
      : OPEN_POSITIONS.filter((r) => r.department === selectedDept);

  const handleApplyForRole = (roleTitle) => {
    setValue("role", roleTitle, { shouldValidate: true });
    setSubmitted(false);
    const el = document.getElementById("apply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="mbs-careers-page">
      {/* 1. HERO SECTION */}
      <section className="mbs-careers-hero">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-careers-hero-grid">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  <span>Careers at Firevy</span>
                </div>
                <h1 className="mbs-careers-hero-title">
                  <span className="mbs-careers-hero-line mbs-careers-hero-line--indented">
                    Build meaningful
                  </span>
                  <span className="mbs-careers-hero-line mbs-careers-hero-line--bottom">
                    <span>products with us</span>
                    <a
                      href="#open-positions"
                      className="mbs-contact-arrow-badge"
                      aria-label="Jump to open positions"
                    >
                      <ArrowDownRight aria-hidden="true" />
                    </a>
                  </span>
                </h1>
              </div>

              <div className="mbs-careers-hero-side">
                <p className="mbs-careers-hero-copy">
                  We partner with ambitious brands and startups worldwide. Join a
                  tight-knit team of engineers, designers, and problem solvers who
                  care deeply about craft.
                </p>

                <div className="mbs-careers-hero-actions">
                  <GooeyButton href="#open-positions" variant="lime">
                    View Open Roles
                  </GooeyButton>
                  <GooeyButton href="#apply" variant="dark">
                    Apply Now
                  </GooeyButton>
                </div>

                <div className="mbs-careers-stats">
                  <div className="mbs-careers-stat">
                    <strong>{OPEN_POSITIONS.length}</strong>
                    <span>Open roles</span>
                  </div>
                  <div className="mbs-careers-stat">
                    <strong>5 Days</strong>
                    <span>Work week</span>
                  </div>
                  <div className="mbs-careers-stat">
                    <strong>Hybrid</strong>
                    <span>Surat & Remote</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY WORK WITH US */}
      <section className="mbs-careers-section">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-careers-head mbs-careers-head--split">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  <span>Why work with us</span>
                </div>
                <h2 className="mbs-careers-h2">
                  A studio built for people who care about craft.
                </h2>
              </div>
              <p className="mbs-careers-subcopy">
                We keep teams small, communication direct, and standards high—so
                you spend your time building work you&apos;re proud to put your
                name on.
              </p>
            </div>

            <div className="mbs-careers-why-grid">
              {WHY_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <article className="mbs-careers-card" key={item.title}>
                    <span className="mbs-careers-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPEN POSITIONS */}
      <section
        className="mbs-careers-section mbs-careers-divider"
        id="open-positions"
      >
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-careers-head mbs-careers-head--split">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  <span>Open Positions</span>
                </div>
                <h2 className="mbs-careers-h2">
                  Find your next role at Firevy.
                </h2>
              </div>

              <div
                className="mbs-careers-filters"
                role="tablist"
                aria-label="Filter open positions by department"
              >
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={selectedDept === dept}
                    className={`mbs-careers-filter-btn${selectedDept === dept ? " is-active" : ""}`}
                    onClick={() => setSelectedDept(dept)}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="mbs-careers-roles-list">
              {filteredRoles.map((role) => (
                <article className="mbs-careers-role-row" key={role.n}>
                  <div className="mbs-careers-role-main">
                    <div className="mbs-careers-role-meta">
                      <span className="mbs-careers-role-badge">
                        <Briefcase size={12} />
                        {role.department}
                      </span>
                      <span className="mbs-careers-role-badge">
                        <MapPin size={12} />
                        {role.location}
                      </span>
                      <span className="mbs-careers-role-badge">
                        {role.type}
                      </span>
                    </div>
                    <h3 className="mbs-careers-role-title">{role.title}</h3>
                    <p className="mbs-careers-role-desc">{role.desc}</p>
                    <div className="mbs-careers-role-skills">
                      {role.skills.map((skill) => (
                        <span className="mbs-careers-skill-pill" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <GooeyButton
                      type="button"
                      variant="lime"
                      onClick={() => handleApplyForRole(role.title)}
                    >
                      Apply for this role
                    </GooeyButton>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. HIRING PROCESS */}
      <section className="mbs-careers-section" id="hiring-process">
        <div className="mbs-container">
          <div className="mbs-careers-dark-band">
            <div className="mbs-careers-head mbs-careers-head--split">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  <span>Hiring Process</span>
                </div>
                <h2 className="mbs-careers-h2">
                  Clear, respectful, and fast.
                </h2>
              </div>
              <p className="mbs-careers-subcopy">
                We respect your time. From application to offer, you&apos;ll
                always know where you stand and what comes next.
              </p>
            </div>

            <div className="mbs-careers-process-grid">
              {HIRING_STEPS.map((step) => (
                <div className="mbs-careers-step-card" key={step.n}>
                  <span className="mbs-careers-step-num">{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <span className="mbs-careers-step-time">{step.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. EMPLOYEE BENEFITS */}
      <section className="mbs-careers-section" id="benefits">
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-careers-head mbs-careers-head--split">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  <span>Employee Benefits</span>
                </div>
                <h2 className="mbs-careers-h2">
                  Perks that support your best work.
                </h2>
              </div>
              <p className="mbs-careers-subcopy">
                Great work happens when people feel supported, trusted, and
                well-equipped every day.
              </p>
            </div>

            <div className="mbs-careers-benefits-grid">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <article className="mbs-careers-card" key={benefit.title}>
                    <span className="mbs-careers-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. LIFE AT FIREVY */}
      <section
        className="mbs-careers-section mbs-careers-divider"
        id="life-at-firevy"
      >
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-careers-head mbs-careers-head--split">
              <div>
                <div className="mbs-eyebrow">
                  <span className="mbs-dot" aria-hidden="true" />
                  <span>Life at Firevy</span>
                </div>
                <h2 className="mbs-careers-h2">Inside our studio culture.</h2>
              </div>
              <p className="mbs-careers-subcopy">
                From deep-focus product sprints to celebrating launches and team
                offsites, here&apos;s a glimpse of everyday life at Firevy.
              </p>
            </div>

            <div className="mbs-careers-life-grid">
              {LIFE_GALLERY.map((photo) => (
                <figure
                  key={photo.caption}
                  className={`mbs-careers-life-card${photo.tall ? " mbs-careers-life-card--tall" : ""}`}
                  style={{ margin: 0 }}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <figcaption className="mbs-careers-life-caption">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. APPLICATION FORM */}
      <section
        className="mbs-careers-section mbs-careers-divider"
        id="apply"
      >
        <div className="mbs-container">
          <div className="mbs-pad">
            <div className="mbs-contact-grid">
              <div className="mbs-contact-intro">
                <div className="mbs-eyebrow" style={{ marginBottom: 12 }}>
                  <span className="mbs-dot" aria-hidden="true" />
                  <span>Apply Now</span>
                </div>
                <h2
                  className="mbs-careers-h2"
                  style={{ marginBottom: 18, fontSize: "clamp(30px, 3.6vw, 46px)" }}
                >
                  Send us your application.
                </h2>
                <p className="mbs-contact-lead">
                  Fill out the form with your details, role of interest, and
                  portfolio or GitHub links. We review every submission within
                  48 hours.
                </p>

                <div className="mbs-contact-hate">
                  <span>Prefer email?</span>
                  <a href="mailto:contact@firevy.co">contact@firevy.co</a>
                </div>
              </div>

              <div>
                {submitted ? (
                  <div className="mbs-contact-success">
                    <div className="mbs-contact-success-icon">
                      <Check size={22} />
                    </div>
                    <h3>Application received.</h3>
                    <p>
                      Thanks for applying to Firevy! Our hiring team will review
                      your profile and reach out within 48 hours.
                    </p>
                    <GooeyButton
                      type="button"
                      variant="dark"
                      onClick={() => {
                        setSubmitted(false);
                        setResumeName("");
                        reset();
                      }}
                    >
                      Submit another application
                    </GooeyButton>
                  </div>
                ) : (
                  <form
                    className="mbs-contact-form"
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                  >
                    <div className="mbs-contact-form-row">
                      <div className="mbs-contact-field">
                        <input
                          className="mbs-contact-input"
                          placeholder="Full Name"
                          aria-label="Full Name"
                          aria-invalid={Boolean(errors.name)}
                          {...register("name", {
                            required: "Please enter your full name.",
                            minLength: {
                              value: 2,
                              message: "Name must be at least 2 characters.",
                            },
                          })}
                        />
                        {errors.name && (
                          <span className="mbs-contact-error" role="alert">
                            {errors.name.message}
                          </span>
                        )}
                      </div>

                      <div className="mbs-contact-field">
                        <input
                          className="mbs-contact-input"
                          type="email"
                          placeholder="Email Address"
                          aria-label="Email Address"
                          aria-invalid={Boolean(errors.email)}
                          {...register("email", {
                            required: "Please enter your email address.",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Please enter a valid email address.",
                            },
                          })}
                        />
                        {errors.email && (
                          <span className="mbs-contact-error" role="alert">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mbs-contact-form-row">
                      <div className="mbs-contact-field">
                        <input
                          className="mbs-contact-input"
                          type="tel"
                          placeholder="Phone Number (Optional)"
                          aria-label="Phone Number (Optional)"
                          {...register("phone")}
                        />
                      </div>

                      <div className="mbs-contact-field">
                        <select
                          className={`mbs-contact-select${selectedRole ? "" : " is-placeholder"}`}
                          aria-label="Position Applying For"
                          aria-invalid={Boolean(errors.role)}
                          {...register("role", {
                            required: "Please select a role.",
                          })}
                        >
                          <option value="">Position Applying For</option>
                          {OPEN_POSITIONS.map((role) => (
                            <option key={role.n} value={role.title}>
                              {role.title}
                            </option>
                          ))}
                          <option value="General / Open Application">
                            General / Open Application
                          </option>
                        </select>
                        <ChevronDown
                          size={16}
                          className="mbs-contact-select-chevron"
                          aria-hidden="true"
                        />
                        {errors.role && (
                          <span className="mbs-contact-error" role="alert">
                            {errors.role.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className="mbs-contact-field"
                      style={{ marginBottom: 14 }}
                    >
                      <input
                        className="mbs-contact-input"
                        type="url"
                        placeholder="Portfolio / GitHub / LinkedIn URL"
                        aria-label="Portfolio, GitHub, or LinkedIn URL"
                        aria-invalid={Boolean(errors.portfolio)}
                        {...register("portfolio", {
                          required: "Please share your portfolio, GitHub, or LinkedIn link.",
                        })}
                      />
                      {errors.portfolio && (
                        <span className="mbs-contact-error" role="alert">
                          {errors.portfolio.message}
                        </span>
                      )}
                    </div>

                    <label className="mbs-careers-file-label">
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <Upload size={16} />
                        {resumeName || "Attach Resume / CV (PDF, DOC, DOCX)"}
                      </span>
                      <span className="mbs-careers-file-pill">
                        {resumeName ? "Change file" : "Browse"}
                      </span>
                      <input
                        type="file"
                        className="mbs-careers-file-input"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setResumeName(file ? file.name : "");
                        }}
                      />
                    </label>

                    <textarea
                      className="mbs-contact-textarea"
                      placeholder="Tell us about a project you're proud of and why you want to join Firevy"
                      aria-label="Cover note"
                      rows="5"
                      aria-invalid={Boolean(errors.coverNote)}
                      {...register("coverNote", {
                        required: "Please share a short note about yourself.",
                        minLength: {
                          value: 15,
                          message: "Please write at least 15 characters.",
                        },
                      })}
                    />
                    {errors.coverNote && (
                      <span className="mbs-contact-error" role="alert">
                        {errors.coverNote.message}
                      </span>
                    )}

                    <label className="mbs-contact-checkbox-row">
                      <input
                        type="checkbox"
                        className="mbs-contact-checkbox"
                        {...register("privacy", {
                          required: "Please confirm you accept our privacy policy.",
                        })}
                      />
                      <span>
                        I agree to Firevy storing my application details for
                        recruitment purposes.
                      </span>
                    </label>
                    {errors.privacy && (
                      <span
                        className="mbs-contact-error"
                        style={{ marginTop: -8, marginBottom: 14 }}
                        role="alert"
                      >
                        {errors.privacy.message}
                      </span>
                    )}

                    <div>
                      <GooeyButton type="submit" variant="dark" icon="arrow">
                        Submit Application
                      </GooeyButton>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="mbs-careers-section" style={{ paddingTop: 16 }}>
        <div className="mbs-container">
          <div className="mbs-careers-final-cta">
            <div>
              <div
                className="mbs-eyebrow"
                style={{ color: "var(--mbs-lime)" }}
              >
                <span className="mbs-dot" aria-hidden="true" />
                <span>Still exploring?</span>
              </div>
              <h2>
                Don&apos;t see your exact role? We&apos;d still love to meet
                you.
              </h2>
              <p>
                We&apos;re always excited to connect with talented engineers,
                designers, and product thinkers. Say hello or get to know the
                team first.
              </p>
            </div>

            <div className="mbs-careers-final-actions">
              <GooeyButton to="/contact" variant="lime">
                Get in touch
              </GooeyButton>
              <GooeyButton to="/company/our-team" variant="light">
                Meet the team
              </GooeyButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
