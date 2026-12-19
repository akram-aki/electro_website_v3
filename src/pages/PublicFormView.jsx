import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/LOGO.png";
import "./PublicFormView.css";

function FormShell({ children }) {
  return (
    <div className="public-form-page">
      <div className="public-form-grain" aria-hidden="true" />
      <div className="public-form-frame">
        <header className="public-form-nav">
          <a className="public-form-brand" href="/" aria-label="Electro Club home">
            <img src={logo} alt="Electro Club" />
            <span>SCIENTIFIC CLUB<br />BOUMERDÈS · EST. 2011</span>
          </a>
          <a className="public-form-site-link" href="/">
            ELECTROCLUB.CC <span aria-hidden="true">↗</span>
          </a>
        </header>

        {children}

        <footer className="public-form-footer">
          <span>ELECTRO SCIENTIFIC CLUB</span>
          <span>THINK IT. BUILD IT. BREAK THROUGH.</span>
        </footer>
      </div>
    </div>
  );
}

function BrandMessage({ icon, title, children }) {
  return (
    <div className="public-form-message-wrap">
      <motion.section
        className="public-form-message"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <span className="public-form-message-icon" aria-hidden="true">{icon}</span>
        <p className="public-form-kicker">ELECTRO / FORM PORTAL</p>
        <h1>{title}</h1>
        <div className="public-form-message-copy">{children}</div>
      </motion.section>
    </div>
  );
}

const PublicFormView = () => {
  const { formId } = useParams();
  const [form, setForm] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchForm = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/forms/${encodeURIComponent(formId)}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Form not found");
        }

        setForm(data.data);
      } catch (err) {
        console.error(err);
        setError(err.message || "Unable to reach the form right now.");
      } finally {
        setLoading(false);
      }
    };

    if (formId) fetchForm();
  }, [formId]);

  const handleInputChange = (e, fieldLabel) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData((current) => ({ ...current, [fieldLabel]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form_id: form.id, data: formData }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError(err.message || "Your response could not be submitted. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <FormShell>
        <BrandMessage icon={<span className="public-form-spinner" />} title="Tuning the signal…">
          Your form is loading. This should only take a moment.
        </BrandMessage>
      </FormShell>
    );
  }

  if (error && !form) {
    return (
      <FormShell>
        <BrandMessage icon="!" title="Signal lost">
          {error || "This form may have moved or been removed."}
        </BrandMessage>
      </FormShell>
    );
  }

  if (!form) return null;

  if (success) {
    return (
      <FormShell>
        <BrandMessage icon="✓" title="You’re on the board.">
          Your response is in. Thanks for being part of what we build.
        </BrandMessage>
      </FormShell>
    );
  }

  if (!form.is_active) {
    return (
      <FormShell>
        <BrandMessage icon="Ⅱ" title="This form is closed">
          Responses are no longer being accepted. Check back with Electro Club for what’s next.
        </BrandMessage>
      </FormShell>
    );
  }

  const fields = Array.isArray(form.fields) ? form.fields : [];

  return (
    <FormShell>
      <motion.main
        className="public-form-content"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <section className="public-form-hero">
          <div className="public-form-intro">
            <p className="public-form-kicker"><span /> OPEN CALL / RESPONSE INTAKE</p>
            <h1>{form.title}</h1>
            {form.description && <p className="public-form-description">{form.description}</p>}
            <div className="public-form-status">
              <span><i /> ACCEPTING RESPONSES</span>
              <span>FACULTY OF TECHNOLOGY · BOUMERDÈS</span>
            </div>
          </div>

          <div className="public-form-art" aria-hidden="true">
            <div className="public-form-art-top"><span>ESC / INTAKE</span><span>36°45′ N&nbsp; 3°28′ E</span></div>
            <div className="public-form-orbit public-form-orbit-one" />
            <div className="public-form-orbit public-form-orbit-two" />
            <div className="public-form-emblem"><span>EC</span><i /></div>
            <div className="public-form-art-mark">ELECTRO<br />SCIENTIFIC CLUB</div>
            <div className="public-form-art-bottom"><span>IDEAS INTO MACHINES</span><span>EST. 2011</span></div>
          </div>
        </section>

        <section className="public-form-card">
          <div className="public-form-card-head">
            <div>
              <p className="public-form-kicker">01 / YOUR DETAILS</p>
              <h2>Make your move.</h2>
            </div>
            <span className="public-form-secure"><i /> LIVE FORM</span>
          </div>

          <form onSubmit={handleSubmit} className="public-form-fields">
            {fields.map((field, index) => {
              const fieldId = `form-field-${index}`;
              const label = (
                <span className="public-form-label">
                  {field.label}
                  {field.required && <span aria-label="required" className="public-form-required">*</span>}
                </span>
              );

              return (
                <motion.div
                  key={`${field.id || field.label}-${index}`}
                  className={`public-form-field ${["textarea", "select", "radio", "checkbox"].includes(field.type) ? "public-form-field-wide" : ""} ${field.type === "checkbox" ? "public-form-field-check" : ""}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.045, 0.3), duration: 0.3 }}
                >
                  {field.type !== "checkbox" && (
                    <label htmlFor={fieldId}>
                      <span className="public-form-field-index">{String(index + 1).padStart(2, "0")}</span>
                      {label}
                    </label>
                  )}

                  {field.type === "textarea" ? (
                    <textarea
                      id={fieldId}
                      required={field.required}
                      onChange={(e) => handleInputChange(e, field.label)}
                      placeholder={`Enter your ${field.label.toLowerCase()}…`}
                      rows={4}
                    />
                  ) : field.type === "select" ? (
                    <select
                      id={fieldId}
                      required={field.required}
                      onChange={(e) => handleInputChange(e, field.label)}
                      defaultValue=""
                    >
                      <option value="" disabled>Select an option</option>
                      {(field.options || []).map((option, optionIndex) => (
                        <option key={`${option}-${optionIndex}`} value={option}>{option}</option>
                      ))}
                    </select>
                  ) : field.type === "checkbox" ? (
                    <label className="public-form-check-label" htmlFor={fieldId}>
                      <input
                        id={fieldId}
                        type="checkbox"
                        required={field.required}
                        onChange={(e) => handleInputChange(e, field.label)}
                      />
                      <span className="public-form-check-box" aria-hidden="true">✓</span>
                      <span>{label}</span>
                    </label>
                  ) : field.type === "radio" ? (
                    <div className="public-form-radio-list">
                      {(field.options || []).map((option, optionIndex) => (
                        <label key={`${option}-${optionIndex}`} className="public-form-radio-option">
                          <input
                            type="radio"
                            name={fieldId}
                            value={option}
                            required={field.required && optionIndex === 0}
                            onChange={(e) => handleInputChange(e, field.label)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <input
                      id={fieldId}
                      type={field.type || "text"}
                      required={field.required}
                      onChange={(e) => handleInputChange(e, field.label)}
                      placeholder={`Enter your ${field.label.toLowerCase()}…`}
                    />
                  )}
                </motion.div>
              );
            })}

            {error && <p className="public-form-error" role="alert">{error}</p>}

            <div className="public-form-submit-row">
              <p>READY WHEN YOU ARE.<br /><span>Every field marked * is required.</span></p>
              <button type="submit" disabled={submitting}>
                <span>{submitting ? "SENDING…" : "SEND RESPONSE"}</span>
                <span className="public-form-submit-arrow" aria-hidden="true">↗</span>
              </button>
            </div>
          </form>
        </section>
      </motion.main>
    </FormShell>
  );
};

export default PublicFormView;
