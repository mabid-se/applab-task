"use client";

import { formConfig, FormField, FormTab } from "@/lib/formConfig";
import { useAppSelector } from "@/lib/hooks";
import { isFieldVisible } from "@/lib/validation";
import React from "react";

interface SummaryTabProps {
  onPrevious: () => void;
  onSubmit: () => void;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({
  onPrevious,
  onSubmit,
}) => {
  const formData = useAppSelector((state) => state.form.data);

  const renderValue = (field: FormField, value: unknown) => {
    if (!isFieldVisible(field, formData)) {
      return null;
    }

    if (field.type === "file" || field.type === "file-multi") {
      if (!value) return <span className="text-gray-500">-</span>;
      const files = Array.isArray(value) ? value : [value];
      return (
        <div className="space-y-1">
          {files.map((file: File, idx: number) => (
            <div key={idx} className="text-sm text-blue-600">
              📄 {file.name}
            </div>
          ))}
        </div>
      );
    }

    if (field.type === "checkbox") {
      return <span className="text-gray-700">{value ? "Yes" : "No"}</span>;
    }

    if (!value || (typeof value === "string" && value.trim() === "")) {
      return <span className="text-gray-500">-</span>;
    }

    return <span className="text-gray-700">{String(value)}</span>;
  };

  const renderSection = (tab: FormTab) => {
    const visibleFields = tab.fields.filter((field) =>
      isFieldVisible(field, formData),
    );

    if (visibleFields.length === 0) return null;

    return (
      <div key={tab.id} className="mb-8">
        <h3 className="text-lg font-semibold text-blue-600 mb-4 pb-2 border-b border-blue-200">
          {tab.title}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleFields.map((field) => (
            <div key={field.name} className="flex flex-col gap-1">
              <span className="text-sm font-medium text-gray-600">
                {field.label}
              </span>
              {renderValue(
                field,
                formData[field.name as keyof typeof formData],
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Summary</h2>
        <p className="text-sm text-gray-600">
          A sub-heading is a mini-headline given to a subsection or paragraph
          within a main piece of writing. They&apos;re smaller than the main
          headline but larger than the paragraph text of the article.
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {formConfig.slice(0, 3).map((tab) => renderSection(tab))}
      </div>

      <div className="flex items-center justify-between mt-8 pt-6 border-t">
        <button
          type="button"
          onClick={onPrevious}
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-300 transition-colors"
        >
          ← Previous
        </button>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onSubmit}
            className="px-6 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};
