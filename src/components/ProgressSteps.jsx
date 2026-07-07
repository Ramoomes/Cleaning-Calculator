const steps = [
  "Home Details",
  "Cleaning Type",
  "Add-ons",
  "Contact Info",
  "Date / Time",
  "Summary"
];

export default function ProgressSteps({ currentStep }) {
  return (
    <div className="progress-wrap" aria-label={`Step ${currentStep + 1} of 6`}>
      <div className="progress-label">
        <span>Step {currentStep + 1} of 6</span>
        <strong>{steps[currentStep]}</strong>
      </div>
      <div className="progress-steps" aria-hidden="true">
        {steps.map((step, index) => (
          <span
            key={step}
            className={index <= currentStep ? "progress-dot active" : "progress-dot"}
          />
        ))}
      </div>
    </div>
  );
}
