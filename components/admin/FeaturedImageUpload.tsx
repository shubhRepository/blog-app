"use client";

import { ImageIcon } from "@/icons/ImageIcon";
import { useRef } from "react";

interface FeaturedImageUploadProps {
  preview: string | null;
  onChange: (url: string | null) => void;
}

export default function FeaturedImageUpload({
  preview,
  onChange,
}: FeaturedImageUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onChange(url);
  };

  return (
    <div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
      <div
        onClick={() => fileRef.current?.click()}
        className={`border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
          preview
            ? "border-indigo-300"
            : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/30"
        }`}
      >
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Featured"
              className="w-full h-40 object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange(null);
              }}
              className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full border border-gray-200 text-gray-500 hover:text-red-500 flex items-center justify-center text-xs shadow-sm"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="py-10 flex flex-col items-center gap-2 text-gray-400">
            <ImageIcon className="w-8 h-8" strokeWidth={1.2} />
            <span className="text-sm font-mono">Click to upload image</span>
          </div>
        )}
      </div>
      <p className="text-xs text-gray-400 mt-2 text-center">
        Recommended size: 1200×630px. Max size 2MB.
      </p>
    </div>
  );
}
