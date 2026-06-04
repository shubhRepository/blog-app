"use client";

import LikeIcon from "@/icons/LikeIcon";
import { useState } from "react";

export default function LikeButton({ initialLikes }: { initialLikes: number }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const toggle = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={toggle}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-200 ${
          liked
            ? "bg-red-50 border-red-200 text-red-500"
            : "bg-white border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700"
        }`}
      >
        <LikeIcon liked={liked} style={liked ? "scale-110" : ""} />
        {likes.toLocaleString()} LIKES
      </button>
      <p className="text-xs text-gray-400">
        Did you find this helpful? Let the author know.
      </p>
    </div>
  );
}
