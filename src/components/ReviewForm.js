import { useState } from "react";
import StarInput from "./StarInput";

// Comment length rules (same as the Review table in mockData.js)
const MIN_LENGTH = 10;
const MAX_LENGTH = 300;

// Form for rating a completed session (Member 3).
// Props:
//   tutorName = shown in the question, e.g. "How was your session with Marcus?"
//   onSubmit  = function called with (rating, comment) when the form is valid
//   onCancel  = function called when the student clicks "Not now"
function ReviewForm({ tutorName, onSubmit, onCancel }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});

  const length = comment.trim().length;

  function handleRatingChange(newRating) {
    setRating(newRating);
    setErrors({ ...errors, rating: "" });
  }

  function handleCommentChange(e) {
    setComment(e.target.value);
    setErrors({ ...errors, comment: "" });
  }

  function validate() {
    const newErrors = {};
    if (rating === 0) newErrors.rating = "Please pick 1 to 5 stars.";
    if (length < MIN_LENGTH) newErrors.comment = `Write at least ${MIN_LENGTH} characters so your tutor knows what helped.`;
    else if (length > MAX_LENGTH) newErrors.comment = `Keep it under ${MAX_LENGTH} characters.`;
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(rating, comment.trim());
    }
  }

  return (
    <form className="review-form" onSubmit={handleSubmit} noValidate>
      <h4>How was your session with {tutorName}?</h4>

      <StarInput value={rating} onChange={handleRatingChange} />
      {errors.rating && <span className="error-text">{errors.rating}</span>}

      <div className="field">
        <label htmlFor="review-comment">Your comment</label>
        <textarea
          id="review-comment"
          rows={3}
          placeholder="What did your tutor explain well? Was anything unclear?"
          value={comment}
          onChange={handleCommentChange}
          className={errors.comment ? "invalid" : ""}
        />
        <div className="field-footer">
          <span>{errors.comment && <span className="error-text">{errors.comment}</span>}</span>
          <span className={length > MAX_LENGTH ? "char-count over" : "char-count"}>
            {length}/{MAX_LENGTH}
          </span>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>
          Not now
        </button>
        <button type="submit" className="btn btn-primary btn-sm">
          Submit review
        </button>
      </div>
    </form>
  );
}

export default ReviewForm;
