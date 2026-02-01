"use client";

import { updateField } from "@/lib/features/formSlice";
import { formConfig, FormField } from "@/lib/formConfig";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { isFieldVisible, validateTab } from "@/lib/validation";
import React, { useState } from "react";
import { Checkbox } from "./Checkbox";
import { Dropdown } from "./Dropdown";
import { FileUpload } from "./FileUpload";
import { TextArea } from "./TextArea";
import { TextInput } from "./TextInput";

interface FormTabProps {
  tabIndex: number;
  onNext: () => void;
  onPrevious: () => void;
}

export const FormTab: React.FC<FormTabProps> = ({
  tabIndex,
  onNext,
  onPrevious,
}) => {
  const dispatch = useAppDispatch();
  const formData = useAppSelector((state) => state.form.data);
  const currentTab = useAppSelector((state) => state.form.currentTab);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const tab = formConfig[tabIndex];

  console.log("tab has: ", tab);

  const handleFieldChange = (fieldName: string, value: unknown) => {
    dispatch(updateField({ field: fieldName as keyof typeof formData, value }));
    // Clear error when field is updated
    if (errors[fieldName]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldName];
        return newErrors;
      });
    }
  };

  const handleNext = () => {
    const validationErrors = validateTab(tab.fields, formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    onNext();
  };

  const renderField = (field: FormField) => {
    if (!isFieldVisible(field, formData)) {
      return null;
    }

    const value = formData[field.name as keyof typeof formData];
    const error = errors[field.name];

    switch (field.type) {
      case "text":
      case "email":
        return (
          <TextInput
            key={field.name}
            name={field.name}
            label={field.label}
            value={value as string}
            onChange={(val) => handleFieldChange(field.name, val)}
            required={field.required}
            placeholder={field.placeholder}
            type={field.type}
            error={error}
            remark={field.remark}
          />
        );

      case "dropdown":
        return (
          <Dropdown
            key={field.name}
            name={field.name}
            label={field.label}
            value={value as string}
            onChange={(val) => handleFieldChange(field.name, val)}
            options={field.options || []}
            required={field.required}
            placeholder={field.placeholder}
            error={error}
            remark={field.remark}
          />
        );

      case "file":
        return (
          <FileUpload
            key={field.name}
            name={field.name}
            label={field.label}
            value={value as File | null}
            onChange={(val) => handleFieldChange(field.name, val)}
            required={field.required}
            multiple={false}
            error={error}
            remark={field.remark}
          />
        );

      case "file-multi":
        return (
          <FileUpload
            key={field.name}
            name={field.name}
            label={field.label}
            value={value as File[]}
            onChange={(val) => handleFieldChange(field.name, val)}
            required={field.required}
            multiple={true}
            error={error}
            remark={field.remark}
          />
        );

      case "checkbox":
        return (
          <Checkbox
            key={field.name}
            name={field.name}
            label={field.label}
            value={value as boolean}
            onChange={(val) => handleFieldChange(field.name, val)}
            required={field.required}
            error={error}
          />
        );

      case "textarea":
        return (
          <TextArea
            key={field.name}
            name={field.name}
            label={field.label}
            value={value as string}
            onChange={(val) => handleFieldChange(field.name, val)}
            required={field.required}
            placeholder={field.placeholder}
            error={error}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-normal text-[#013B82]">{tab.title}</h2>
        <p className="text-base text-black">
          A sub-heading is a mini-headline given to a subsection or paragraph
          within a main piece of writing. They&apos;re smaller than the main
          headline but larger than the paragraph text of the article.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tab.fields.map((field) => renderField(field))}
      </div>

      <div className="flex items-center justify-between mt-8 pt-6 border-t">
        <button
          type="button"
          onClick={onPrevious}
          disabled={currentTab === 0}
          className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
            currentTab === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          ← Previous
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Next →
        </button>
      </div>
    </div>
  );
};
