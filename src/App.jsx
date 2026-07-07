import { useMemo, useState } from "react";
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
  const estimate = useMemo(() => calculateEstimate(formData), [formData]);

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
                <a className="primary-button" href="#quote">Get a Quick Quote</a>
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
    </main>
  );
}
