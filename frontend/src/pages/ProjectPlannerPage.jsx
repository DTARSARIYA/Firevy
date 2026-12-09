import React, { useRef, useState } from "react";
import { Check, Pause, Play } from "lucide-react";
import { GooeyButton } from "../components/common/ShapePrimitives";
import { services } from "../data/services";
import "../styles/ProjectPlannerPage.css";

/**
 * 4-step Project Planner page (/project-planner) opened from the navbar
 * "Start a project" button, styled after MadeByShape with Firevy.co data.
 */
export default function ProjectPlannerPage() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    launchDate: "",
    budgetMin: "",
    budgetMax: "",
    selectedServices: [],
    summary: "",
    briefFile: null,
    newsletter: false,
  });

  const allServiceTitles = services.map((s) => s.title);
  const isAllSelected =
    allServiceTitles.length > 0 &&
    allServiceTitles.every((t) => form.selectedServices.includes(t));

  const toggleVideoPlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const updateField = (e) => {
    const { name, type, value, checked, files } = e.target;
    setError("");
    if (type === "file") {
      const file = files?.[0] || null;
      if (file && file.size > 10 * 1024 * 1024) {
        setError("File size must be under 10 MB.");
        return;
      }
      setForm((prev) => ({ ...prev, briefFile: file }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const toggleService = (title) => {
    setError("");
    setForm((prev) => {
      const exists = prev.selectedServices.includes(title);
      return {
        ...prev,
        selectedServices: exists
          ? prev.selectedServices.filter((s) => s !== title)
          : [...prev.selectedServices, title],
      };
    });
  };

  const toggleAllServices = () => {
    setError("");
    setForm((prev) => ({
      ...prev,
      selectedServices: isAllSelected ? [] : [...allServiceTitles],
    }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    setError("");

    if (step === 1) {
      if (!form.name.trim() || form.name.trim().length < 2) {
        setError("Please enter your name (at least 2 characters).");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setError("Please enter a valid email address.");
        return;
      }
      if (!form.company.trim() || form.company.trim().length < 2) {
        setError("Please enter your company name.");
        return;
      }
    }

    if (step === 2) {
      if (!form.launchDate) {
        setError("Please select your target launch date.");
        return;
      }
      const minVal = Number(form.budgetMin.replace(/,/g, "").trim());
      const maxVal = Number(form.budgetMax.replace(/,/g, "").trim());
      if (!form.budgetMin.trim() || Number.isNaN(minVal) || minVal <= 0) {
        setError("Please enter a valid minimum budget in INR.");
        return;
      }
      if (!form.budgetMax.trim() || Number.isNaN(maxVal) || maxVal < minVal) {
        setError("Maximum budget must be greater than or equal to minimum budget.");
        return;
      }
    }

    if (step === 3 && form.selectedServices.length === 0) {
      setError("Please select at least one service.");
      return;
    }

    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.summary.trim() && !form.briefFile) {
      setError("Please provide a project summary or upload a project brief.");
      return;
    }
    if (form.summary.trim() && form.summary.trim().length < 10) {
      setError("Project summary must be at least 10 characters.");
      return;
    }
    setSubmitted(true);
  };

  const resetPlanner = () => {
    setSubmitted(false);
    setStep(1);
    setError("");
    setForm({
      name: "",
      email: "",
      company: "",
      launchDate: "",
      budgetMin: "",
      budgetMax: "",
      selectedServices: [],
      summary: "",
      briefFile: null,
      newsletter: false,
    });
  };

  return (
    <section className="mbs-planner-page">
      <div className="mbs-planner-container">
        {/* Left Reel */}
        <div className="mbs-planner-reel-col">
          <div className="mbs-planner-reel-card">
            <video
              ref={videoRef}
              className="mbs-planner-reel-video"
              src="/videos/showreel.mp4"
              loop
              playsInline
            />
            <button
              type="button"
              className="mbs-planner-reel-play"
              onClick={toggleVideoPlay}
              aria-label={isPlaying ? "Pause studio video" : "Play studio video"}
            >
              {isPlaying ? (
                <Pause size={15} fill="currentColor" />
              ) : (
                <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />
              )}
            </button>
          </div>
        </div>

        {/* Right 4-Step Form */}
        <div className="mbs-planner-main">
          {submitted ? (
            <div className="mbs-planner-success">
              <div className="mbs-planner-success-icon">
                <Check size={24} />
              </div>
              <h1 className="mbs-planner-heading">Enquiry received!</h1>
              <p className="mbs-planner-step-label">
                Thanks, {form.name}. Our team at Firevy will review your project
                details and get back to you shortly.
              </p>
              <GooeyButton type="button" variant="lime" onClick={resetPlanner}>
                Start another project
              </GooeyButton>
            </div>
          ) : (
            <form
              onSubmit={step === 4 ? handleSubmit : handleNext}
              noValidate
            >
              <div className="mbs-planner-progress-track">
                <div
                  className="mbs-planner-progress-fill"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
              <p className="mbs-planner-step-label">Step {step} of 4</p>

              {step === 1 && (
                <>
                  <h1 className="mbs-planner-heading">
                    Let&apos;s start at the very beginning
                  </h1>
                  <div className="mbs-planner-fields">
                    <label className="mbs-planner-field">
                      <input
                        className="mbs-planner-input"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={updateField}
                        placeholder=" "
                        required
                      />
                      <span className="mbs-planner-label">Name</span>
                    </label>
                    <label className="mbs-planner-field">
                      <input
                        className="mbs-planner-input"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={updateField}
                        placeholder=" "
                        required
                      />
                      <span className="mbs-planner-label">Email</span>
                    </label>
                    <label className="mbs-planner-field">
                      <input
                        className="mbs-planner-input"
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={updateField}
                        placeholder=" "
                      />
                      <span className="mbs-planner-label">Company</span>
                    </label>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h1 className="mbs-planner-heading">
                    Let&apos;s talk budget &amp; timelines
                  </h1>
                  <div className="mbs-planner-fields">
                    <div>
                      <span className="mbs-planner-sublabel">
                        I want to launch my project on:
                      </span>
                      <label className="mbs-planner-field">
                        <input
                          className="mbs-planner-input"
                          type="date"
                          name="launchDate"
                          value={form.launchDate}
                          onChange={updateField}
                        />
                        <span className="mbs-planner-label">DD/MM/YYYY</span>
                      </label>
                    </div>

                    <div>
                      <span className="mbs-planner-sublabel">
                        My budget is between
                      </span>
                      <div className="mbs-planner-inline-row">
                        <label className="mbs-planner-budget-field">
                          <span className="mbs-planner-inr" aria-hidden="true">
                            INR
                          </span>
                          <input
                            className="mbs-planner-budget-input"
                            type="text"
                            name="budgetMin"
                            value={form.budgetMin}
                            onChange={updateField}
                            aria-label="Minimum budget in INR"
                          />
                        </label>
                        <span className="mbs-planner-inline-sep">and</span>
                        <label className="mbs-planner-budget-field">
                          <span className="mbs-planner-inr" aria-hidden="true">
                            INR
                          </span>
                          <input
                            className="mbs-planner-budget-input"
                            type="text"
                            name="budgetMax"
                            value={form.budgetMax}
                            onChange={updateField}
                            aria-label="Maximum budget in INR"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h1 className="mbs-planner-heading">
                    What services do you require?
                  </h1>
                  <div className="mbs-planner-fields">
                    <div className="mbs-planner-services">
                      {services.map((service) => {
                        const selected = form.selectedServices.includes(
                          service.title,
                        );
                        return (
                          <button
                            key={service.n}
                            type="button"
                            className={`mbs-planner-service-pill${
                              selected ? " is-selected" : ""
                            }`}
                            onClick={() => toggleService(service.title)}
                          >
                            {service.title}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        className={`mbs-planner-service-pill${
                          isAllSelected ? " is-selected" : ""
                        }`}
                        onClick={toggleAllServices}
                      >
                        I want it all!
                      </button>
                    </div>
                  </div>
                </>
              )}

              {step === 4 && (
                <>
                  <h1 className="mbs-planner-heading">Give us the deets!</h1>
                  <div className="mbs-planner-fields">
                    <label className="mbs-planner-field">
                      <textarea
                        className="mbs-planner-textarea"
                        name="summary"
                        value={form.summary}
                        onChange={updateField}
                        placeholder=" "
                      />
                      <span className="mbs-planner-label">
                        Please provide a summary of your project
                      </span>
                    </label>

                    <label className="mbs-planner-upload">
                      <div className="mbs-planner-upload-info">
                        <span className="mbs-planner-upload-title">
                          Or upload a project brief
                        </span>
                        <span className="mbs-planner-upload-meta">
                          File size PDF, docx, max. 10 MB
                        </span>
                      </div>
                      <span className="mbs-planner-upload-file">
                        {form.briefFile
                          ? form.briefFile.name
                          : "No file chosen"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={updateField}
                        style={{ display: "none" }}
                      />
                    </label>

                    <label className="mbs-planner-checkbox-row">
                      <input
                        className="mbs-planner-checkbox"
                        type="checkbox"
                        name="newsletter"
                        checked={form.newsletter}
                        onChange={updateField}
                      />
                      <span>
                        Subscribe to our newsletter for all the latest Firevy
                        goss!
                      </span>
                    </label>
                  </div>
                </>
              )}

              {error && (
                <span className="mbs-planner-error" role="alert">
                  {error}
                </span>
              )}

              <div className="mbs-planner-actions" style={{ marginTop: "1.5rem" }}>
                {step > 1 && (
                  <button
                    type="button"
                    className="mbs-planner-back"
                    onClick={() => {
                      setError("");
                      setStep((s) => Math.max(1, s - 1));
                    }}
                  >
                    Back
                  </button>
                )}
                <GooeyButton type="submit" variant="lime">
                  {step === 4 ? "Send Enquiry" : "Next Step"}
                </GooeyButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
