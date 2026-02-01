/**
 * FORM CONFIGURATION - JSON-based form builder
 *
 * This file defines the entire form structure using JSON.
 * No hardcoded components - everything is built from this config.
 *
 * How it works:
 * 1. Define field types and properties
 * 2. Define tabs with their fields
 * 3. Components read this config and render automatically
 */

/**
 * FormField Interface - Defines a single form field
 *
 * Each field has:
 * - name: Field ID (must match FormData interface)
 * - label: Display text for user
 * - type: What kind of input to show
 * - required: Must be filled before moving to next tab
 * - condition: When to show this field (optional)
 * - validation: Rules for checking the value (optional)
 */
export interface FormField {
  name: string;
  label: string;
  type:
    | "text" // Simple text input
    | "email" // Email input with validation
    | "dropdown" // Select dropdown
    | "file" // Single file upload
    | "file-multi" // Multiple file upload
    | "checkbox" // Checkbox
    | "textarea"; // Multi-line text
  required: boolean;

  // Optional validation rules
  validation?: {
    pattern?: string; // Regex pattern to match
    message?: string; // Error message if pattern fails
  };

  // For dropdown fields
  options?: string[];

  // UI helpers
  placeholder?: string;
  remark?: string; // Small hint text

  // Conditional visibility
  // Example: Show this field only if purpose = "Overfly"
  condition?: {
    field: string; // Which field to check
    values: string[]; // Show if field has one of these values
  };
}

/**
 * FormTab Interface - Defines one tab
 *
 * Each tab has:
 * - id: Tab number (0-3)
 * - title: Tab display name
 * - fields: Array of fields in this tab
 */
export interface FormTab {
  id: number;
  title: string;
  fields: FormField[];
}

/**
 * FORM CONFIGURATION ARRAY
 *
 * This is the complete form definition in JSON format.
 * 4 tabs total: Application Info, Purpose & Docs, Additional Info, Summary
 *
 * Components read this array and automatically:
 * 1. Render the correct input type
 * 2. Apply validation rules
 * 3. Show/hide conditional fields
 * 4. Display in the Summary tab
 */
export const formConfig: FormTab[] = [
  /**
   * TAB 1: Application Information
   *
   * Basic user information - all fields are required
   * No conditional logic here, always shows all 7 fields
   */
  {
    id: 0,
    title: "Application Information",
    fields: [
      {
        name: "name",
        label: "Name",
        type: "text",
        required: true,
        placeholder: "Enter your name",
      },
      {
        name: "emailAddress",
        label: "Email address",
        type: "email",
        required: true,
        placeholder: "Enter your email",
        validation: {
          pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", // Email regex
          message: "Please enter a valid email address",
        },
      },
      {
        name: "city",
        label: "City",
        type: "text",
        required: true,
        placeholder: "Enter your city",
      },
      {
        name: "country",
        label: "Country",
        type: "dropdown",
        required: true,
        options: [
          "Australia",
          "Canada",
          "India",
          "Pakistan",
          "UK",
          "USA",
          "Other",
        ],
        placeholder: "Select country",
      },
      {
        name: "mobileNumber",
        label: "Mobile number",
        type: "text",
        required: true,
        placeholder: "Enter mobile number",
        remark: "numbers only",
        validation: {
          pattern: "^[0-9]+$", // Only digits
          message: "Please enter numbers only",
        },
      },
      {
        name: "address",
        label: "Address",
        type: "text",
        required: true,
        placeholder: "Enter your address",
      },
      {
        name: "pin",
        label: "Pin",
        type: "text",
        required: true,
        placeholder: "Enter PIN",
        remark: "numbers only",
        validation: {
          pattern: "^[0-9]+$", // Only digits
          message: "Please enter numbers only",
        },
      },
    ],
  },

  /**
   * TAB 2: Purpose and Documents
   *
   * KEY FEATURE: Conditional fields based on "purpose" dropdown
   *
   * How it works:
   * 1. User selects a purpose (Overfly, Business, Cargo, etc.)
   * 2. Only fields with matching condition.values show up
   * 3. Other purpose fields remain hidden
   *
   * Example: If purpose = "Overfly"
   *   - Shows: Filed Route Plan, Operating Crew Profile, etc.
   *   - Hides: All Business, Cargo, Technical fields
   */
  {
    id: 1,
    title: "Purpose and Documents",
    fields: [
      // The main dropdown that controls conditional visibility
      {
        name: "purpose",
        label: "Purpose",
        type: "dropdown",
        required: true,
        options: [
          "Overfly",
          "Business",
          "Cargo",
          "Technical",
          "Medical",
          "Training",
        ],
        placeholder: "Select purpose",
      },

      /*
       * OVERFLY FIELDS
       * Only visible when purpose = "Overfly"
       */
      {
        name: "filedRoutePlan",
        label: "Field Router Plan",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Overfly"] },
      },

      /*
       * BUSINESS FIELDS
       * Only visible when purpose = "Business"
       */
      {
        name: "operatingCrewProfile",
        label: "Operating Crew Profile",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Business"] },
      },
      {
        name: "travelerManifest",
        label: "Traveler Manifest",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Business"] },
      },
      {
        name: "receivingContactReference",
        label: "Receiving Contact Reference",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Business"] },
      },
      {
        name: "authorizedSignatoryRecord",
        label: "Authorized Signatory Record",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Business"] },
      },
      {
        name: "connectingSectorConfirmation",
        label: "Connecting Sector Confirmation",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Business"] },
      },
      {
        name: "groundHandlingConfirmationBusiness",
        label: "Ground Handling Confirmation",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Business"] },
      },

      /*
       * CARGO FIELDS
       * Only visible when purpose = "Cargo"
       */
      {
        name: "registrationDocumentCopy",
        label: "Registration Document Copy",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "medicalFitnessDocument",
        label: "Medical Fitness Document",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "consigneeAuthorizationNote",
        label: "Consignee Authorization Note",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "airworthinessComplianceRecord",
        label: "Airworthiness Compliance Record",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "airworthinessCertificates",
        label: "Airworthiness Certificates",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "operatorLicenseDetails",
        label: "Operator License Details",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "hullInsuranceDetails",
        label: "Hull Insurance Details",
        type: "file-multi",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "acousticComplianceRecord",
        label: "Acoustic Compliance Record",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "registrationEvidenceFile",
        label: "Registration Evidence File",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "waybillIdentifier",
        label: "Waybill Identifier",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "coverageCertificate",
        label: "Coverage Certificate",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "importClearancePermit",
        label: "Import Clearance Permit",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "hazardousCargoDeclaration",
        label: "Hazardous Cargo Declaration",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },
      {
        name: "technicalReleaseConfirmation",
        label: "Technical Release Confirmation",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Cargo"] },
      },

      /*
       * TECHNICAL FIELDS
       * Only visible when purpose = "Technical"
       */
      {
        name: "maintenanceConfirmation",
        label: "Maintenance Confirmation",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Technical"] },
      },
      {
        name: "crewExitLog",
        label: "Crew Exit Log",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Technical"] },
      },
      {
        name: "accommodationBookingProof",
        label: "Accommodation Booking Proof",
        type: "checkbox",
        required: false,
        condition: { field: "purpose", values: ["Technical"] },
      },
      {
        name: "hotelConfirmation",
        label: "If Yes please provide Hotel Confirmation",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Technical"] },
      },
      {
        name: "groundHandlingConfirmationTechnical",
        label: "Ground Handling Confirmation",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Technical"] },
      },

      /*
       * MEDICAL FIELDS
       * Only visible when purpose = "Medical"
       */
      {
        name: "medicalFacilityNote",
        label: "Medical Facility Note",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Medical"] },
      },
      {
        name: "passengerDetails",
        label: "Passenger Details",
        type: "file",
        required: true,
        condition: { field: "purpose", values: ["Medical"] },
      },
      {
        name: "groundHandlingConfirmationMedical",
        label: "Ground Handling Confirmation",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Medical"] },
      },

      /*
       * TRAINING FIELDS
       * Only visible when purpose = "Training"
       */
      {
        name: "completeAtsRoute",
        label: "Complete ATS Route",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Training"] },
      },
      {
        name: "circuitLandingCount",
        label: "Circuit Landing Count",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Training"] },
      },
      {
        name: "trainingSessionSchedule",
        label: "Training Session Schedule",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Training"] },
      },
      {
        name: "groundHandlingConfirmationTraining",
        label: "Ground Handling Confirmation",
        type: "text",
        required: true,
        condition: { field: "purpose", values: ["Training"] },
      },
    ],
  },
  {
    id: 2,
    title: "Additional Information",
    fields: [
      {
        name: "additionalDetails",
        label: "Additional details",
        type: "textarea",
        required: false,
      },
      {
        name: "additionalAttachment",
        label: "Additional attachment",
        type: "file-multi",
        required: false,
      },
      {
        name: "agreement",
        label: "Agreement",
        type: "checkbox",
        required: true,
      },
    ],
  },
  {
    id: 3,
    title: "Summary",
    fields: [],
  },
];
