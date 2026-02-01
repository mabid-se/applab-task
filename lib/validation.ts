/**
 * VALIDATION LOGIC - Custom validation without third-party libraries
 *
 * This file contains all validation logic for the form.
 * No Zod, no Yup, no react-hook-form - all custom code.
 *
 * Three main functions:
 * 1. validateField - Validates a single field
 * 2. validateTab - Validates all fields in a tab
 * 3. isFieldVisible - Checks if a field should be shown
 */

import { FormData } from "@/lib/features/formSlice";
import { FormField } from "@/lib/formConfig";

/**
 * validateField - Validates a single form field
 *
 * Validation steps:
 * 1. Check if field is visible (based on conditions)
 * 2. If not visible, skip validation (return null)
 * 3. Check if required field is empty
 * 4. Check if value matches validation pattern (regex)
 *
 * @param field - The field configuration from formConfig
 * @param value - The current value of the field
 * @param formData - All form data (needed to check conditions)
 * @returns Error message string, or null if valid
 */
export const validateField = (
  field: FormField,
  value: unknown,
  formData: FormData,
): string | null => {
  // STEP 1: Check if field should be visible
  // Example: If purpose = "Cargo" but field requires "Overfly", skip validation
  if (field.condition) {
    const conditionFieldValue =
      formData[field.condition.field as keyof FormData];

    // Field is not visible, so don't validate it
    if (!field.condition.values.includes(conditionFieldValue as string)) {
      return null;
    }
  }

  // STEP 2: Check required fields
  if (field.required) {
    // Checkbox validation
    if (field.type === "checkbox") {
      if (!value) {
        return `${field.label} is required`;
      }
    }
    // File upload validation (single or multiple)
    else if (field.type === "file" || field.type === "file-multi") {
      if (!value || (Array.isArray(value) && value.length === 0)) {
        return `${field.label} is required`;
      }
    }
    // Text/email/dropdown validation
    else {
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return `${field.label} is required`;
      }
    }
  }

  // STEP 3: Validate pattern (regex) if exists
  // Example: Email must match email pattern, Mobile must be numbers only
  if (field.validation?.pattern && value && typeof value === "string") {
    const regex = new RegExp(field.validation.pattern);
    if (!regex.test(value)) {
      return field.validation.message || `${field.label} is invalid`;
    }
  }

  // No errors found
  return null;
};

/**
 * validateTab - Validates all fields in a tab
 *
 * This runs when user clicks "Next" button.
 * Goes through each field and collects all errors.
 *
 * @param fields - Array of fields in the current tab
 * @param formData - All form data
 * @returns Object with field names as keys and error messages as values
 *          Example: { "email": "Email is required", "name": "Name is required" }
 */
export const validateTab = (
  fields: FormField[],
  formData: FormData,
): { [key: string]: string } => {
  const errors: { [key: string]: string } = {};

  // Check each field
  fields.forEach((field) => {
    const error = validateField(
      field,
      formData[field.name as keyof FormData],
      formData,
    );

    // If there's an error, add it to the errors object
    if (error) {
      errors[field.name] = error;
    }
  });

  return errors;
};

/**
 * isFieldVisible - Checks if a field should be displayed
 *
 * Used by components to decide whether to render a field.
 *
 * How it works:
 * - If field has no condition, always show it
 * - If field has condition, check if the condition field's value matches
 *
 * Example:
 * Field condition: { field: "purpose", values: ["Overfly"] }
 * If formData.purpose = "Overfly" → return true (show field)
 * If formData.purpose = "Cargo" → return false (hide field)
 *
 * @param field - The field configuration
 * @param formData - All form data
 * @returns true if field should be shown, false if hidden
 */
export const isFieldVisible = (
  field: FormField,
  formData: FormData,
): boolean => {
  // No condition = always visible
  if (!field.condition) return true;

  // Check if condition field has one of the required values
  const conditionFieldValue = formData[field.condition.field as keyof FormData];
  return field.condition.values.includes(conditionFieldValue as string);
};
