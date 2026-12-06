// =============================================================================
// Avatar.js – coloured circle with a person's initials, e.g. "Alex Tan" -> "AT"
// -----------------------------------------------------------------------------
// Props (color and size have default values – Lesson 6, default props):
//   name  = the person's full name
//   color = background colour of the circle
//   size  = "sm" | "md" | "lg" (picks the CSS class)
// =============================================================================
function Avatar({ name, color = "#1e3a5f", size = "md" }) {
  // Work out the initials:
  // "Alex Tan" -> ["Alex", "Tan"] -> ["A", "T"] -> "AT" -> first 2 letters -> upper case
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    // Inline style object (Lesson 5): backgroundColor is camelCase in JSX.
    <div className={`avatar avatar-${size}`} style={{ backgroundColor: color }} aria-hidden="true">
      {initials}
    </div>
  );
}

export default Avatar;
