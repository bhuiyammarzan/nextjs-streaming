"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Heart } from "lucide-react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <Button
      variant={"ghost"}
      size={"icon"}
      onClick={(e) => {
        e.stopPropagation();
        setLiked(!liked);
      }}
    >
      <Heart
        className={`h-5 w-5 ${
          liked ? "fill-red-500 text-red-500" : "text-gray-500"
        }`}
      />
    </Button>
  );
}
