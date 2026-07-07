import { bathroomOptions, bedroomOptions, homeSizeOptions } from "../data/formOptions";
import { FormField, SelectField } from "./FormField";

export default function FormStepHomeDetails({ formData, updateField, errors }) {
  return (
    <div className="step-content">
      <div className="step-heading">
        <h3>Tell us about your home</h3>
        <p>This helps us calculate a realistic estimated price range.</p>
      </div>

      <div className="field-grid">
        <SelectField
          label="Bedrooms"
          value={formData.bedrooms}
          onChange={(value) => updateField("bedrooms", value)}
          placeholder="Select number of bedrooms"
          options={bedroomOptions}
          error={errors.bedrooms}
        />
        <SelectField
          label="Bathrooms"
          value={formData.bathrooms}
          onChange={(value) => updateField("bathrooms", value)}
          placeholder="Select number of bathrooms"
          options={bathroomOptions}
          error={errors.bathrooms}
        />
      </div>

      <SelectField
        label="Home Size"
        value={formData.homeSize}
        onChange={(value) => updateField("homeSize", value)}
        placeholder="Select approximate square footage"
        options={homeSizeOptions}
        error={errors.homeSize}
      />

      <FormField label="ZIP Code" error={errors.zipCode}>
        <input
          value={formData.zipCode}
          onChange={(event) => updateField("zipCode", event.target.value)}
          placeholder="Enter ZIP code"
          inputMode="numeric"
        />
      </FormField>
    </div>
  );
}
