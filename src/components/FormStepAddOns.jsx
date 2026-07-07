import { addOnOptions } from "../data/formOptions";

export default function FormStepAddOns({ formData, toggleAddOn }) {
  return (
    <div className="step-content">
      <div className="step-heading">
        <h3>Would you like to add anything extra?</h3>
        <p>Optional add-ons help make the estimate more accurate. You can skip this step.</p>
      </div>

      <div className="checkbox-list">
        {addOnOptions.map((option) => (
          <label
            key={option.value}
            className={formData.addOns.includes(option.value) ? "checkbox-card selected" : "checkbox-card"}
          >
            <input
              type="checkbox"
              checked={formData.addOns.includes(option.value)}
              onChange={() => toggleAddOn(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
