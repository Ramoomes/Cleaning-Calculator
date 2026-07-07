import { useEffect, useRef, useState } from "react";
import FormStepAddOns from "./FormStepAddOns";
import FormStepCleaningType from "./FormStepCleaningType";
import FormStepContactInfo from "./FormStepContactInfo";
import FormStepHomeDetails from "./FormStepHomeDetails";
import FormStepSchedule from "./FormStepSchedule";
import FormStepSummary from "./FormStepSummary";
import ProgressSteps from "./ProgressSteps";
import { bathroomOptions, bedroomOptions, cleaningTypeOptions } from "../data/formOptions";
import { FormField, SelectField } from "./FormField";
import {
  CalculatorIcon,
  ClockIcon,
  LockIcon,
  ShieldCheckIcon,
  SparkleIcon
} from "./icons";

const totalSteps = 6;

function validateStep(step, formData) {
  const errors = {};

  if (step === 0) {
    if (!formData.bedrooms) errors.bedrooms = "Please select the number of bedrooms.";
    if (!formData.bathrooms) errors.bathrooms = "Please select the number of bathrooms.";
    if (!formData.homeSize) errors.homeSize = "Please select the approximate home size.";
    if (!formData.zipCode.trim()) errors.zipCode = "Please enter a ZIP code.";
  }

  if (step === 1) {
    if (!formData.cleaningType) errors.cleaningType = "Please choose a cleaning type.";
    if (formData.cleaningType === "recurring" && !formData.recurringFrequency) {
      errors.recurringFrequency = "Please choose a recurring frequency.";
    }
  }

  if (step === 3) {
    if (!formData.name.trim()) errors.name = "Please enter your name.";
    if (!formData.email.trim()) errors.email = "Please enter your email address.";
    if (!formData.phone.trim()) errors.phone = "Please enter your phone number.";
  }

  if (step === 4) {
    if (!formData.preferredDate) errors.preferredDate = "Please choose a preferred date.";
    if (!formData.preferredTime) errors.preferredTime = "Please choose a preferred time window.";
  }

  return errors;
}

export default function QuoteForm({ formData, setFormData, estimate, onSubmit }) {
  const [quickStarted, setQuickStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState({});
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [currentStep, quickStarted]);

  function updateField(field, value) {
    setFormData((current) => {
      const next = { ...current, [field]: value };
      if (field === "cleaningType" && value !== "recurring") {
        next.recurringFrequency = "";
      }
      return next;
    });
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function toggleAddOn(value) {
    setFormData((current) => ({
      ...current,
      addOns: current.addOns.includes(value)
        ? current.addOns.filter((item) => item !== value)
        : [...current.addOns, value]
    }));
  }

  function goNext() {
    const nextErrors = validateStep(currentStep, formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setCurrentStep((step) => Math.min(step + 1, totalSteps - 1));
  }

  function startEstimate() {
    const quickErrors = {};
    if (!formData.bedrooms) quickErrors.bedrooms = "Required";
    if (!formData.bathrooms) quickErrors.bathrooms = "Required";
    if (!formData.cleaningType) quickErrors.cleaningType = "Required";
    if (!formData.zipCode.trim()) quickErrors.zipCode = "Required";

    setErrors(quickErrors);
    if (Object.keys(quickErrors).length) return;

    setQuickStarted(true);
    setCurrentStep(0);
  }

  function goBack() {
    setErrors({});
    if (currentStep === 0) {
      setQuickStarted(false);
      return;
    }
    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  function handleSubmit() {
    onSubmit();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <form className="quote-card" onSubmit={(event) => event.preventDefault()}>
      <div className="quote-card-header">
        <span className="quote-header-orb" aria-hidden="true" />
        <span className="quote-header-spark one" aria-hidden="true">✦</span>
        <span className="quote-header-spark two" aria-hidden="true">✦</span>
        <div className="quote-title-wrap">
          <span className="quote-header-icon">
            <CalculatorIcon />
          </span>
          <div>
            <h2>Quick Quote</h2>
            <p>Get your estimate in seconds</p>
          </div>
        </div>
        {quickStarted ? (
          <div className="live-estimate" aria-live="polite">
            <span>Current estimate</span>
            <strong>{estimate.label}</strong>
          </div>
        ) : null}
      </div>

      {!quickStarted ? (
        <div className="quote-card-content quick-start-content" ref={contentRef}>
          <div className="quick-trust-strip" aria-label="Quote request trust notes">
            <span><ShieldCheckIcon />Trusted & Insured</span>
            <span><ClockIcon />Fast & Easy</span>
            <span><LockIcon />Secure & Private</span>
          </div>
          <div className="quick-start-body">
            <SelectField
              label="Bedrooms"
              value={formData.bedrooms}
              onChange={(value) => updateField("bedrooms", value)}
              placeholder="Select bedrooms"
              options={bedroomOptions}
              error={errors.bedrooms}
            />
            <SelectField
              label="Bathrooms"
              value={formData.bathrooms}
              onChange={(value) => updateField("bathrooms", value)}
              placeholder="Select bathrooms"
              options={bathroomOptions}
              error={errors.bathrooms}
            />
            <SelectField
              label="Service Type"
              value={formData.cleaningType}
              onChange={(value) => updateField("cleaningType", value)}
              placeholder="Choose service type"
              options={cleaningTypeOptions}
              error={errors.cleaningType}
            />
            <FormField label="ZIP Code" error={errors.zipCode}>
              <input
                value={formData.zipCode}
                onChange={(event) => updateField("zipCode", event.target.value)}
                placeholder="Enter ZIP code"
                inputMode="numeric"
              />
            </FormField>
            <button className="primary-button quick-submit" type="button" onClick={startEstimate}>
              <SparkleIcon />
              See My Estimate
              <span aria-hidden="true">→</span>
            </button>
            <p className="quick-confirm-note">
              <LockIcon />
              This is a booking request. Final pricing and availability will be confirmed by the
              business.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="quote-card-content" ref={contentRef}>
            <ProgressSteps currentStep={currentStep} />

            {currentStep === 0 ? (
              <FormStepHomeDetails formData={formData} updateField={updateField} errors={errors} />
            ) : null}
            {currentStep === 1 ? (
              <FormStepCleaningType formData={formData} updateField={updateField} errors={errors} />
            ) : null}
            {currentStep === 2 ? <FormStepAddOns formData={formData} toggleAddOn={toggleAddOn} /> : null}
            {currentStep === 3 ? (
              <FormStepContactInfo formData={formData} updateField={updateField} errors={errors} />
            ) : null}
            {currentStep === 4 ? (
              <FormStepSchedule formData={formData} updateField={updateField} errors={errors} />
            ) : null}
            {currentStep === 5 ? <FormStepSummary formData={formData} estimate={estimate} /> : null}
          </div>

          <div className="quote-card-footer">
            <div className="form-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={goBack}
              >
                {currentStep === 0 ? "Back to Quote" : "Back"}
              </button>
              {currentStep < totalSteps - 1 ? (
                <button className="primary-button" type="button" onClick={goNext}>
                  Continue
                </button>
              ) : (
                <button className="primary-button" type="button" onClick={handleSubmit}>
                  Submit Booking Request
                </button>
              )}
            </div>
            <p className="quote-footnote">
              Final pricing and availability are confirmed by the business after review.
            </p>
          </div>
        </>
      )}
    </form>
  );
}
