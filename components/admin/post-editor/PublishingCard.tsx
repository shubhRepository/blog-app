"use client";

import SideCard from "../SideCard";
import Label from "../Label";
import { Status } from "@/types/post";
import DropdownIcon from "@/icons/DropdownIcon";

interface PublishingCardProps {
  status: Status;
  onStatusChange: (status: Status) => void;
  saving: boolean;
  onSave: (status: Status) => void;
}

export default function PublishingCard({
  status,
  onStatusChange,
  saving,
  onSave,
}: PublishingCardProps) {
  return (
    <SideCard>
      <Label>Publishing</Label>
      <div className="space-y-3 mb-4">
        {/* Status */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Status:</span>
          <div className="relative">
            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value as Status)}
              className="appearance-none pl-3 pr-7 py-1 text-sm border border-gray-200 rounded-md bg-white focus:outline-none focus:border-indigo-400 transition text-gray-700"
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
              <option value="Archived">Archived</option>
            </select>
            <DropdownIcon />
          </div>
        </div>

        {/* Visibility */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Visibility:</span>
          <span className="text-sm font-semibold text-indigo-600">Public</span>
        </div>

        {/* Schedule */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Schedule:</span>
          <span className="text-sm text-gray-500">Immediately</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="space-y-2">
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave("Published")}
          className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 text-white text-xs font-bold tracking-widest uppercase rounded-md transition-colors"
        >
          {saving && status !== "Draft" ? "Publishing..." : "Publish Post"}
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave("Draft")}
          className="w-full py-2.5 border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-60 text-xs font-bold tracking-widest uppercase rounded-md transition-colors"
        >
          {saving && status === "Draft" ? "Saving..." : "Save Draft"}
        </button>
      </div>
    </SideCard>
  );
}
