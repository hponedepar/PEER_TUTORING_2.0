// Circle with the user's initials. size: "sm" | "md" | "lg"
function Avatar({ name, color = "#1e3a5f", size = "md" }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`avatar avatar-${size}`} style={{ backgroundColor: color }} aria-hidden="true">
      {initials}
    </div>
  );
}

export default Avatar;
