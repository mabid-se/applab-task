import { Label } from "@/app/_components/ui/label";
import React, { useState } from "react";

interface FileUploadProps {
  name: string;
  label: string;
  value: File | File[] | null;
  onChange: (files: File | File[] | null) => void;
  required?: boolean;
  multiple?: boolean;
  error?: string;
  remark?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  name,
  label,
  value,
  onChange,
  required = false,
  multiple = false,
  error,
  remark,
}) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);

    // Simulate file upload delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (multiple) {
      const fileArray = Array.from(files);
      const existingFiles = Array.isArray(value) ? value : [];
      onChange([...existingFiles, ...fileArray]);
    } else {
      onChange(files[0]);
    }

    setUploading(false);
  };

  const handleRemoveFile = (index: number) => {
    if (Array.isArray(value)) {
      const newFiles = value.filter((_, i) => i !== index);
      onChange(newFiles.length > 0 ? newFiles : null);
    } else {
      onChange(null);
    }
  };

  const getFilesList = () => {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  };

  const filesList = getFilesList();

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name} className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
        {remark && (
          <span className="text-xs text-gray-500 ml-2">({remark})</span>
        )}
      </Label>

      <div className="flex items-center gap-2">
        <label
          htmlFor={name}
          className={`px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-sm cursor-pointer hover:bg-gray-200 transition-colors ${
            uploading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {uploading ? "Uploading..." : "Choose file"}
        </label>
        <input
          id={name}
          name={name}
          type="file"
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
          disabled={uploading}
        />
        <span className="text-xs text-gray-500">
          {multiple
            ? "Accepted Formats (.pdf .doc .png .jpeg)"
            : "Select a file"}
        </span>
      </div>

      {filesList.length > 0 && (
        <div className="mt-2 space-y-2">
          {filesList.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm"
            >
              <div className="flex items-center gap-2">
                <span className="text-red-500">📄</span>
                <span className="text-gray-700">{file.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveFile(index)}
                  className="text-red-500 hover:text-red-700 ml-2"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};
