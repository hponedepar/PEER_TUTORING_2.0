// Clickable 1-5 star picker for the review form (Member 3).
// Props:
//   value    = the rating chosen so far (0 means nothing picked yet)
//   onChange = function called with the new rating (1-5) when a star is clicked

// Word shown next to the stars. Index 0 is used when nothing is picked.
const LABELS = ["Pick a rating", "Poor", "Okay", "Good", "Very good", "Excellent"];

function StarInput({ value, onChange }) {
  const numbers = [1, 2, 3, 4, 5];

  return (
    <div className="star-input">
      {numbers.map((n) => (
        <button
          key={n}
          type="button"
          className={n <= value ? "star on" : "star"}
          onClick={() => onChange(n)}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
      <span className="star-label">{LABELS[value]}</span>
    </div>
  );
}

export default StarInput;
