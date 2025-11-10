
import { Star, StarHalf, StarOff } from 'lucide-react';

interface RatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  className?: string;
}

export function Rating({ rating, maxRating = 5, size = 16, className }: RatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = maxRating - fullStars - halfStar;

  return (
    <div className={`flex items-center gap-1 text-amber-500 ${className}`} aria-label={`Rating: ${rating} out of ${maxRating} stars`}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} fill="currentColor" style={{ width: size, height: size }} />
      ))}
      {halfStar === 1 && <StarHalf key="half" fill="currentColor" style={{ width: size, height: size }} />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} style={{ width: size, height: size }} />
      ))}
    </div>
  );
}
