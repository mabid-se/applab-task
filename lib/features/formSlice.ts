/**
 * FORM SLICE - Redux State Management
 *
 * This file manages all form data using Redux Toolkit.
 * It stores form values, current tab, and completed tabs.
 */

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/**
 * FormData Interface - Defines all form fields and their types
 *
 * All fields from the 3 tabs are defined here.
 * Tab 1: Basic info (name, email, etc.)
 * Tab 2: Purpose-based conditional fields
 * Tab 3: Additional info and agreement
 */
export interface FormData {
  // Tab 1: Application Information (always shown)
  name: string;
  emailAddress: string;
  city: string;
  country: string;
  mobileNumber: string;
  address: string;
  pin: string;

  // Tab 2: Purpose dropdown (determines which fields show)
  purpose: string;

  // Tab 2: Overfly-specific fields
  filedRoutePlan: File[];
  operatingCrewProfile: File[];
  travelerManifest: File[];
  receivingContactReference: File[];
  authorizedSignatoryRecord: File[];
  connectingSectorConfirmation: File[];
  groundHandlingConfirmation: string;
  registrationDocumentCopy: File | null;

  // Tab 2: Business-specific fields
  receivingContactReferenceBusiness: File[];

  // Tab 2: Cargo-specific fields
  medicalFitnessDocument: File[];
  consigneeAuthorizationNote: File[];
  airworthinessComplianceRecord: File[];
  airworthinessCertificates: File[];
  operatorLicenseDetails: File[];
  hullInsuranceDetails: File[];
  acousticComplianceRecord: File | null;
  registrationEvidenceFile: File | null;
  waybillIdentifier: File | null;
  coverageCertificate: File | null;
  importClearancePermit: File | null;
  hazardousCargoDeclaration: File | null;
  technicalReleaseConfirmation: string;
  maintenanceConfirmation: File | null;
  crewLog: File | null;

  // Tab 2: Technical-specific fields
  accommodationBookingProof: boolean;
  hotelConfirmation: File | null;
  groundHandlingConfirmationTechnical: string;
  medicalFacilityNote: File | null;
  passengerDetails: File | null;

  // Tab 2: Medical-specific fields
  groundHandlingConfirmationMedical: string;

  // Tab 2: Training-specific fields
  completeAtsRoute: string;
  circuitLandingCount: string;
  trainingSessionSchedule: string;
  groundHandlingConfirmationTraining: string;

  // Tab 3: Additional Information
  additionalDetails: string;
  additionalAttachment: File[];
  agreement: boolean;
}

/**
 * FormState Interface - Redux state structure
 *
 * data: All form field values
 * currentTab: Which tab is currently active (0-3)
 * completedTabs: Array of tab numbers that user has completed
 */
interface FormState {
  data: FormData;
  currentTab: number;
  completedTabs: number[];
}

/**
 * Initial State - Default empty values for all fields
 *
 * When app starts, all fields are empty strings, empty arrays, or false
 */
const initialState: FormState = {
  data: {
    // Tab 1 defaults
    name: "",
    emailAddress: "",
    city: "",
    country: "",
    mobileNumber: "",
    address: "",
    pin: "",
    purpose: "",

    // Tab 2: Overfly defaults
    filedRoutePlan: [],
    operatingCrewProfile: [],
    travelerManifest: [],
    receivingContactReference: [],
    authorizedSignatoryRecord: [],
    connectingSectorConfirmation: [],
    groundHandlingConfirmation: "",
    registrationDocumentCopy: null,

    // Tab 2: Business defaults
    receivingContactReferenceBusiness: [],

    // Tab 2: Cargo defaults
    medicalFitnessDocument: [],
    consigneeAuthorizationNote: [],
    airworthinessComplianceRecord: [],
    airworthinessCertificates: [],
    operatorLicenseDetails: [],
    hullInsuranceDetails: [],
    acousticComplianceRecord: null,
    registrationEvidenceFile: null,
    waybillIdentifier: null,
    coverageCertificate: null,
    importClearancePermit: null,
    hazardousCargoDeclaration: null,
    technicalReleaseConfirmation: "",
    maintenanceConfirmation: null,
    crewLog: null,

    // Tab 2: Technical defaults
    accommodationBookingProof: false,
    hotelConfirmation: null,
    groundHandlingConfirmationTechnical: "",
    medicalFacilityNote: null,
    passengerDetails: null,

    // Tab 2: Medical defaults
    groundHandlingConfirmationMedical: "",

    // Tab 2: Training defaults
    completeAtsRoute: "",
    circuitLandingCount: "",
    trainingSessionSchedule: "",
    groundHandlingConfirmationTraining: "",

    // Tab 3 defaults
    additionalDetails: "",
    additionalAttachment: [],
    agreement: false,
  },
  currentTab: 0, // Start at first tab
  completedTabs: [], // No tabs completed yet
};

/**
 * REDUX SLICE - Creates actions and reducers automatically
 *
 * Redux Toolkit creates these functions for us:
 * - Actions to dispatch (updateField, setCurrentTab, etc.)
 * - Reducers to update state
 */
const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    /**
     * updateField - Updates a single form field
     *
     * Usage: dispatch(updateField({ field: 'name', value: 'John' }))
     *
     * @param field - The field name to update
     * @param value - The new value for that field
     */
    updateField: (
      state,
      action: PayloadAction<{ field: keyof FormData; value: unknown }>,
    ) => {
      // Update the specific field with the new value
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (state.data[action.payload.field] as any) = action.payload.value;
    },

    /**
     * setCurrentTab - Changes the active tab
     *
     * Usage: dispatch(setCurrentTab(1))
     *
     * @param payload - Tab number (0-3)
     */
    setCurrentTab: (state, action: PayloadAction<number>) => {
      state.currentTab = action.payload;
    },

    /**
     * markTabCompleted - Marks a tab as completed
     *
     * Usage: dispatch(markTabCompleted(0))
     * This allows user to navigate to next tab
     *
     * @param payload - Tab number to mark as completed
     */
    markTabCompleted: (state, action: PayloadAction<number>) => {
      // Only add if not already in the list
      if (!state.completedTabs.includes(action.payload)) {
        state.completedTabs.push(action.payload);
      }
    },

    /**
     * resetForm - Resets everything to initial state
     *
     * Usage: dispatch(resetForm())
     * Clears all data and goes back to tab 0
     */
    resetForm: (state) => {
      state.data = initialState.data;
      state.currentTab = 0;
      state.completedTabs = [];
    },
  },
});

/**
 * Export actions and reducer
 *
 * Actions: Use in components to update state
 * Reducer: Used in store.ts to combine with Redux
 */
export const { updateField, setCurrentTab, markTabCompleted, resetForm } =
  formSlice.actions;
export default formSlice.reducer;
