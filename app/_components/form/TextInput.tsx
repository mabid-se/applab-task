import { Label } from "@/app/_components/ui/label";
import React from "react";

interface TextInputProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  type?: "text" | "email";
  error?: string;
  remark?: string;
}

export const TextInput: React.FC<TextInputProps> = ({
  name,
  label,
  value,
  onChange,
  required = false,
  placeholder = "",
  type = "text",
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
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};
