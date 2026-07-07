import { timeWindowOptions } from "../data/formOptions";
import { FormField, SelectField } from "./FormField";

export default function FormStepSchedule({ formData, updateField, errors }) {
  return (
    <div className="step-content">
      <div className="step-heading">
        <h3>When would you prefer the cleaning?</h3>
        <p>This is a booking request. The appointment is not confirmed until the business contacts you.</p>
      </div>

      <div className="field-grid">
        <FormField label="Preferred Date" error={errors.preferredDate}>
          <input
            value={formData.preferredDate}
            onChange={(event) => updateField("preferredDate", event.target.value)}
            type="date"
          />
        </FormField>
        <SelectField
          label="Preferred Time Window"
          value={formData.preferredTime}
          onChange={(value) => updateField("preferredTime", value)}
          placeholder="Select a time window"
          options={timeWindowOptions}
          error={errors.preferredTime}
        />
      </div>

      <FormField label="Notes">
        <textarea
          value={formData.notes}
          onChange={(event) => updateField("notes", event.target.value)}
          placeholder="Example: Please call before arrival, parking details, special cleaning requests..."
          rows="4"
        />
      </FormField>
    </div>
  );
}
