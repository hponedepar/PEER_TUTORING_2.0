// Row of 4 coloured number cards at the top of a page.
// stats = [{ label: "Pending requests", value: 2 }]
function StatCards({ stats }) {
  return (
    <section className="stats">
      {stats.map((stat) => (
        <div key={stat.label} className="stat card">
          <span className="stat-value">{stat.value}</span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </section>
  );
}

export default StatCards;
