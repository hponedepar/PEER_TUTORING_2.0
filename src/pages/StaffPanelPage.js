import { useState } from "react";
import StaffTutorsTab from "../components/StaffTutorsTab";
import EmptyState from "../components/EmptyState";

// Staff Panel shell. Member 4 owns this page and the CA dates / Modules tabs.
// The Tutors tab (member 1) lives in components/StaffTutorsTab.js; keep rendering it here.
function StaffPanelPage({ users, onSetTutorStatus, onViewProfile }) {
  const [tab, setTab] = useState("tutors");
  const pendingCount = users.filter((u) => u.role === "tutor" && u.status === "Pending").length;

  const tabs = [
    { id: "tutors", label: "Tutors", count: pendingCount },
    { id: "ca", label: "CA dates" },
    { id: "modules", label: "Modules" },
  ];

  return (
    <div>
      <div className="page-head">
        <p className="eyebrow">Staff only</p>
        <h1>
          Staff <em>panel</em>
        </h1>
        <p className="muted">Approve tutors, manage CA dates and keep the module list up to date.</p>
      </div>

      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? "tab active" : "tab"} onClick={() => setTab(t.id)}>
            {t.label}
            {t.count > 0 && <span className="tab-count">{t.count}</span>}
          </button>
        ))}
      </div>

      {tab === "tutors" && <StaffTutorsTab users={users} onSetTutorStatus={onSetTutorStatus} onViewProfile={onViewProfile} />}
      {tab !== "tutors" && <EmptyState icon="🚧" title="Coming soon" message="This tab is being built by another team member." />}
    </div>
  );
}

export default StaffPanelPage;
