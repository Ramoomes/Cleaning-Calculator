import { useEffect, useMemo, useState } from "react";
import QuoteForm from "./components/QuoteForm";
import SuccessScreen from "./components/SuccessScreen";
import { calculateEstimate } from "./utils/calculateEstimate";

export const initialFormData = {
  bedrooms: "",
  bathrooms: "",
  homeSize: "",
  zipCode: "",
  cleaningType: "",
  recurringFrequency: "",
  addOns: [],
  name: "",
  email: "",
  phone: "",
  address: "",
  preferredDate: "",
  preferredTime: "",
  notes: ""
};

export default function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const estimate = useMemo(() => calculateEstimate(formData), [formData]);

  useEffect(() => {
    if (!isQuoteModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsQuoteModalOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isQuoteModalOpen]);

  function startNewQuote() {
    setFormData(initialFormData);
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToOverview() {
    setIsSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="app-shell">
      <header className="site-header" aria-label="Main navigation">
        <div className="site-header-inner">
          <div className="header-spacer" aria-hidden="true" />
          <nav className="main-nav" aria-label="Primary navigation">
            <a href="#top">Home</a>
            <a href="#quote">Contact</a>
            <a href="#top">Services</a>
          </nav>
          <div className="header-icons" aria-label="Contact links">
            <span aria-hidden="true">f</span>
            <span aria-hidden="true">ig</span>
            <span aria-hidden="true">☎</span>
          </div>
        </div>
      </header>

      <section id="top" className="hero-section" aria-label="Residential cleaning quote request demo">
        <div className="hero-overlay">
          <div className="hero-layout">
            <div className="hero-content">
              <h1>
                <span>Residential Cleaning</span>
                <span>in Austin, TX</span>
              </h1>
              <p className="hero-subtitle">
                Get a fast estimated price range and request your preferred cleaning time in just a
                few simple steps.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => setIsQuoteModalOpen(true)}
                >
                  Get a Quick Quote
                </button>
                <a className="hero-secondary-button" href="#quote">Request a Cleaning</a>
              </div>
            </div>

            <div id="quote" className="form-column">
              {isSubmitted ? (
                <SuccessScreen
                  formData={formData}
                  estimate={estimate}
                  onStartNewQuote={startNewQuote}
                  onBackToOverview={backToOverview}
                />
              ) : (
                <QuoteForm
                  formData={formData}
                  setFormData={setFormData}
                  estimate={estimate}
                  onSubmit={() => setIsSubmitted(true)}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {isQuoteModalOpen ? (
        <div
          className="quote-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsQuoteModalOpen(false);
          }}
        >
          <section
            className="quote-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Quick Quote"
          >
            <button
              className="quote-modal-close"
              type="button"
              aria-label="Close quote form"
              autoFocus
              onClick={() => setIsQuoteModalOpen(false)}
            >
              ×
            </button>
            {isSubmitted ? (
              <SuccessScreen
                formData={formData}
                estimate={estimate}
                onStartNewQuote={startNewQuote}
                onBackToOverview={() => {
                  backToOverview();
                  setIsQuoteModalOpen(false);
                }}
              />
            ) : (
              <QuoteForm
                formData={formData}
                setFormData={setFormData}
                estimate={estimate}
                onSubmit={() => setIsSubmitted(true)}
              />
            )}
          </section>
        </div>
      ) : null}
    </main>
  );
}
