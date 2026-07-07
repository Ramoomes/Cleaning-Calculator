import {
  addOnOptions,
  bathroomOptions,
  bedroomOptions,
  cleaningTypeOptions,
  homeSizeOptions,
  labelFor,
  recurringFrequencyOptions,
  timeWindowOptions
} from "../data/formOptions";

function addOnLabels(values) {
  if (!values.length) {
    return "No add-ons selected";
  }

  return values.map((value) => labelFor(addOnOptions, value)).join(", ");
}

export function buildSummary(formData, estimate) {
  const service = labelFor(cleaningTypeOptions, formData.cleaningType);
  const frequency =
    formData.cleaningType === "recurring"
      ? labelFor(recurringFrequencyOptions, formData.recurringFrequency)
      : "";

  return [
    {
      label: "Service",
      value: frequency ? `${service} - ${frequency}` : service
    },
    {
      label: "Home Details",
      value: `${labelFor(bedroomOptions, formData.bedrooms)}, ${labelFor(
        bathroomOptions,
        formData.bathrooms
      )}, ${labelFor(homeSizeOptions, formData.homeSize)}, ZIP: ${formData.zipCode || "Not provided"}`
    },
    {
      label: "Selected Add-ons",
      value: addOnLabels(formData.addOns)
    },
    {
      label: "Contact Info",
      value: `${formData.name || "Not provided"} | ${formData.phone || "No phone"} | ${
        formData.email || "No email"
      }`
    },
    {
      label: "Address or ZIP",
      value: formData.address || formData.zipCode || "Not provided"
    },
    {
      label: "Preferred Date & Time",
      value: `${formData.preferredDate || "No date selected"} | ${labelFor(
        timeWindowOptions,
        formData.preferredTime
      )}`
    },
    {
      label: "Notes",
      value: formData.notes || "No notes provided"
    },
    {
      label: "Estimated Price Range",
      value: estimate.label
    }
  ];
}

export default function SummaryRows({ rows }) {
  return (
    <div className="summary-list">
      {rows.map((row) => (
        <div className="summary-row" key={row.label}>
          <span>{row.label}</span>
          <strong>{row.value}</strong>
        </div>
      ))}
    </div>
  );
}
