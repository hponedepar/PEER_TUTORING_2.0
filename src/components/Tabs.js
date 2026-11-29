// Reusable tab bar (used by Tutor Dashboard and Staff Panel; My Sessions can reuse it too).
// Props:
//   tabs     = [{ id: "requests", label: "Requests", count: 2 }]   (count is optional)
//   active   = id of the tab that is selected
//   onChange = function called with the id of the tab the user clicked
function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={active === tab.id}
          className={active === tab.id ? "tab active" : "tab"}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          {tab.count !== undefined && <span className="tab-count">{tab.count}</span>}
        </button>
      ))}
    </div>
  );
}

export default Tabs;
