import { useState } from "react";
import Tabs from "../components/Tabs";
import CaDateManager from "../components/CaDateManager";
import ModuleManager from "../components/ModuleManager";

// Staff Panel for RP staff: tutor approvals, CA dates, modules
function AdminPage({ modules, assessments, onAddModule, onEditModule, onDeleteModule, onAddAssessment, onEditAssessment, onDeleteAssessment }) {
  // Which tab is open
  const [activeTab, setActiveTab] = useState("cas");

  // Tab buttons
  const tabs = [
    { id: "tutors", label: "Tutors" },
    { id: "cas", label: "CA dates" },
    { id: "modules", label: "Modules" },
  ];

  return (
    <div className="staff-panel">
      <h1>Staff Panel</h1>

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {/* Only the open tab's content is shown */}
      {activeTab === "tutors" && <p>Tutor approvals are built by Member 1.</p>}
      {activeTab === "cas" && (
        <CaDateManager
          assessments={assessments}
          modules={modules}
          onAddAssessment={onAddAssessment}
          onEditAssessment={onEditAssessment}
          onDeleteAssessment={onDeleteAssessment}
        />
      )}
      {activeTab === "modules" && (
        <ModuleManager
          modules={modules}
          onAddModule={onAddModule}
          onEditModule={onEditModule}
          onDeleteModule={onDeleteModule}
        />
      )}
    </div>
  );
}

export default AdminPage;
