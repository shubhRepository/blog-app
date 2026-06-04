"use client";

import { useRef } from "react";
import ToolbarBtn from "./ToolbarBtn";
import { ImageIcon } from "@/icons/ImageIcon";
import InfoIcon from "@/icons/InfoIcon";

interface ContentEditorProps {
  content: string;
  onChange: (content: string) => void;
  wordCount: number;
  lastSaved: string;
}

export default function ContentEditor({
  content,
  onChange,
  wordCount,
  lastSaved,
}: ContentEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const wrap = (before: string, after: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = content.slice(start, end);
    const newContent =
      content.slice(0, start) + before + selected + after + content.slice(end);
    onChange(newContent);
    setTimeout(() => {
      ta.focus();
      ta.setSelectionRange(start + before.length, end + before.length);
    }, 0);
  };

  const insertLine = (prefix: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const lineStart = content.lastIndexOf("\n", start - 1) + 1;
    const newContent =
      content.slice(0, lineStart) + prefix + content.slice(lineStart);
    onChange(newContent);
    setTimeout(() => ta.focus(), 0);
  };

  return (
    <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-100">
        <ToolbarBtn title="Bold" onClick={() => wrap("**", "**")}>
          <strong>B</strong>
        </ToolbarBtn>
        <ToolbarBtn title="Italic" onClick={() => wrap("*", "*")}>
          <em>I</em>
        </ToolbarBtn>
        <ToolbarBtn title="Code" onClick={() => wrap("`", "`")}>
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
            />
          </svg>
        </ToolbarBtn>
        <div className="w-px h-5 bg-gray-200 mx-1" />
        <ToolbarBtn title="Bullet list" onClick={() => insertLine("- ")}>
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
        </ToolbarBtn>
        <ToolbarBtn title="Numbered list" onClick={() => insertLine("1. ")}>
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.242 5.992h12m-12 6.003H20.24m-12 5.999h12M4.117 7.495v-3.75H2.99m1.125 3.75H2.99m1.125 0H5.24m-1.92 2.577a1.125 1.125 0 113.45 2.1H2.99m5.25 0h.008v.008h-.008V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>
        </ToolbarBtn>
        <div className="w-px h-5 bg-gray-200 mx-1" />
        <ToolbarBtn title="Link" onClick={() => wrap("[", "](url)")}>
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244"
            />
          </svg>
        </ToolbarBtn>
        <ToolbarBtn title="Image" onClick={() => wrap("![alt](", ")")}>
          <ImageIcon className="w-4 h-4" strokeWidth={1.5} />
        </ToolbarBtn>

        {/* Markdown hint */}
        <div className="ml-auto flex items-center gap-1.5 text-xs text-gray-400">
          <span>Markdown Supported</span>
          <InfoIcon className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Start writing your masterpiece..."
        rows={16}
        className="w-full px-4 py-3 text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none font-mono leading-relaxed"
      />

      {/* Footer bar */}
      <div className="px-4 py-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
        <span>Word count: {wordCount}</span>
        <span>Last saved: {lastSaved}</span>
      </div>
    </div>
  );
}
