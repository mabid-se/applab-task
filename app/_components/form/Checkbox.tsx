import { Label } from "@/app/_components/ui/label";
import React from "react";

interface CheckboxProps {
  name: string;
  label: string;
  value: boolean;
  onChange: (checked: boolean) => void;
  required?: boolean;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  name,
  label,
  value,
  onChange,
  required = false,
  error,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
        />
        <Label
          htmlFor={name}
          className="text-sm font-medium text-gray-700 cursor-pointer"
        >
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      </div>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};
