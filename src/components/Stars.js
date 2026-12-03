// Read-only star rating, e.g. ★★★★☆ 4.5 (2)
function Stars({ rating, count }) {
  if (!count) return <span className="stars-none">No ratings yet</span>;

  const rounded = Math.round(rating);
  return (
    <span className="stars" aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${count} reviews`}>
      <span className="stars-icons" aria-hidden="true">
        {"★".repeat(rounded)}
        {"☆".repeat(5 - rounded)}
      </span>
      <span className="stars-number">{rating.toFixed(1)}</span>
      <span className="stars-count">({count})</span>
    </span>
  );
}

export default Stars;
