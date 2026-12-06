// =============================================================================
// Stars.js – read-only star rating, e.g. ★★★★☆ 4.5 (2)
// -----------------------------------------------------------------------------
// Props:
//   rating = average rating, e.g. 4.5
//   count  = how many reviews the rating is based on
// Used on the Find a Tutor cards and on tutor profiles.
// =============================================================================

// The five star positions. Static data, so it lives outside the component (Lesson 9).
const STAR_POSITIONS = [1, 2, 3, 4, 5];

function Stars({ rating, count }) {
  // Conditional rendering with an if statement (Lesson 4):
  // a tutor with no reviews shows a short message instead of stars.
  if (!count) {
    return <span className="stars-none">No ratings yet</span>;
  }

  // Round to a whole number of stars, e.g. 4.5 -> 5, 4.4 -> 4.
  const rounded = Math.round(rating);

  // One character per position: a full star up to `rounded`, an empty star after it.
  const starText = STAR_POSITIONS.map((position) => (position <= rounded ? "★" : "☆")).join("");

  return (
    <span className="stars" aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${count} reviews`}>
      <span className="stars-icons" aria-hidden="true">
        {starText}
      </span>
      {/* toFixed(1) always shows one decimal place, e.g. 4 -> "4.0" */}
      <span className="stars-number">{rating.toFixed(1)}</span>
      <span className="stars-count">({count})</span>
    </span>
  );
}

export default Stars;
