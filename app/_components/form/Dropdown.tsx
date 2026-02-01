import { Label } from "@/app/_components/ui/label";
import React from "react";

interface DropdownProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  required?: boolean;
  placeholder?: string;
  error?: string;
  remark?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  name,
  label,
  value,
  onChange,
  options,
  required = false,
  placeholder = "Select an option",
  error,
  remark,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
        {remark && (
          <span className="text-xs text-gray-500 ml-2">({remark})</span>
        )}
      </Label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};
