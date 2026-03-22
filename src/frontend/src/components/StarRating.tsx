import { Star } from "lucide-react";

const STARS = [1, 2, 3, 4, 5] as const;

interface StarRatingProps {
  rating: number;
  reviews?: number;
  size?: "sm" | "md";
}

export function StarRating({ rating, reviews, size = "sm" }: StarRatingProps) {
  const filled = Math.round(rating);
  const cls = size === "sm" ? "w-3 h-3" : "w-4 h-4";
  return (
    <div className="flex items-center gap-1">
      {STARS.map((n) => (
        <Star
          key={n}
          className={cls}
          style={{
            fill: n <= filled ? "oklch(0.71 0.19 52)" : "transparent",
            color: "oklch(0.71 0.19 52)",
          }}
        />
      ))}
      {reviews !== undefined && (
        <span className="text-xs text-muted-foreground ml-1">({reviews})</span>
      )}
    </div>
  );
}
