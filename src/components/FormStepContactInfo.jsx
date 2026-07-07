import { FormField } from "./FormField";

export default function FormStepContactInfo({ formData, updateField, errors }) {
  return (
    <div className="step-content">
      <div className="step-heading">
        <h3>How can we contact you?</h3>
        <p>Your details are needed so the business can follow up and confirm availability.</p>
      </div>

      <FormField label="Full Name" error={errors.name}>
        <input
          value={formData.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Enter your full name"
        />
      </FormField>

      <div className="field-grid">
        <FormField label="Email Address" error={errors.email}>
          <input
            value={formData.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="Enter your email"
            type="email"
          />
        </FormField>
        <FormField label="Phone Number" error={errors.phone}>
          <input
            value={formData.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="Enter your phone number"
            type="tel"
          />
        </FormField>
      </div>

      <FormField label="Address or ZIP Code">
        <input
          value={formData.address}
          onChange={(event) => updateField("address", event.target.value)}
          placeholder="Enter address or ZIP code"
        />
      </FormField>

      <p className="helper-copy">
        We’ll use this information to follow up and confirm your request.
      </p>
    </div>
  );
}
