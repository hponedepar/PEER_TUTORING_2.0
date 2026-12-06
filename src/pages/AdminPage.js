import { useState } from "react";
import Tabs from "../components/Tabs";
import StaffTutorsTab from "../components/StaffTutorsTab";
import CaDateManager from "../components/CaDateManager";
import ModuleManager from "../components/ModuleManager";

// Staff Panel for RP staff: tutor approvals, CA dates, modules
function AdminPage({
  adminUser,
  users,
  modules,
  assessments,
  onAddModule,
  onEditModule,
  onDeleteModule,
  onAddAssessment,
  onEditAssessment,
  onDeleteAssessment,
  onSetTutorStatus,
  onViewProfile,
}) {
  // Which tab is open (starts on Tutors so staff see new applications first)
  const [activeTab, setActiveTab] = useState("tutors");

  // Tab buttons
  const tabs = [
    { id: "tutors", label: "Tutors" },
    { id: "cas", label: "CA dates" },
    { id: "modules", label: "Modules" },
  ];

  return (
    <div className="staff-panel">
      <h1>Staff Panel</h1>
      <p className="dash-welcome">
        👋 Logged in as <strong>{adminUser.name}</strong> (RP staff)
      </p>

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {/* Only the open tab's content is shown */}
      {activeTab === "tutors" && (
        // Member 1: approve / reject tutors (components/StaffTutorsTab.js)
        <StaffTutorsTab users={users} onSetTutorStatus={onSetTutorStatus} onViewProfile={onViewProfile} />
      )}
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
