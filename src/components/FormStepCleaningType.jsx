import { cleaningTypeOptions, recurringFrequencyOptions } from "../data/formOptions";
import { SelectField } from "./FormField";

export default function FormStepCleaningType({ formData, updateField, errors }) {
  return (
    <div className="step-content">
      <div className="step-heading">
        <h3>What type of cleaning do you need?</h3>
        <p>Choose the option that best matches the job.</p>
      </div>

      <div className="option-list">
        {cleaningTypeOptions.map((option) => (
          <label
            key={option.value}
            className={
              formData.cleaningType === option.value ? "choice-card selected" : "choice-card"
            }
          >
            <input
              type="radio"
              name="cleaningType"
              value={option.value}
              checked={formData.cleaningType === option.value}
              onChange={() => updateField("cleaningType", option.value)}
            />
            <span>
              <strong>{option.label}</strong>
              <small>{option.description}</small>
            </span>
          </label>
        ))}
      </div>

      {errors.cleaningType ? <p className="step-error">{errors.cleaningType}</p> : null}

      {formData.cleaningType === "recurring" ? (
        <SelectField
          label="How often?"
          value={formData.recurringFrequency}
          onChange={(value) => updateField("recurringFrequency", value)}
          placeholder="Select frequency"
          options={recurringFrequencyOptions}
          error={errors.recurringFrequency}
        />
      ) : null}
    </div>
  );
}
