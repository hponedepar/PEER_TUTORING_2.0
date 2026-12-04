import { useState } from "react";
import Tabs from "../components/Tabs";
import StatCards from "../components/StatCards";
import StaffTutorsTab from "../components/StaffTutorsTab";
import CaDateManager from "../components/CaDateManager";
import ModuleManager from "../components/ModuleManager";
import { TODAY } from "../data/mockData";

// Staff Panel for RP staff (admin role).
// Overview numbers on top, then 3 tabs: tutor approvals, CA dates and the module list.
function AdminPage({
  adminUser,
  users,
  modules,
  tutorProfiles,
  slots,
  sessions,
  assessments,
  onAddModule,
  onDeleteModule,
  onAddAssessment,
  onDeleteAssessment,
  onSetTutorStatus,
  onViewProfile,
}) {
  // Which tab is open: "tutors" | "cas" | "modules"
  // Opens on "tutors" so staff see new applications first.
  const [activeTab, setActiveTab] = useState("tutors");

  // ----- Numbers worked out from the data (no extra state needed) -----
  const approvedCount = tutorProfiles.filter((p) => p.status === "Approved").length;
  const pendingCount = tutorProfiles.filter((p) => p.status === "Pending").length;
  const upcomingCaCount = assessments.filter((a) => a.date >= TODAY).length;

  // No-show rate = no-shows out of all sessions that have already happened.
  const noShowCount = sessions.filter((s) => s.status === "No-show").length;
  const finishedCount = sessions.filter((s) => s.status === "Completed" || s.status === "No-show").length;
  const noShowRate = finishedCount === 0 ? 0 : Math.round((noShowCount / finishedCount) * 100);

  const stats = [
    { label: "Approved tutors", value: approvedCount },
    { label: "Applications to check", value: pendingCount },
    { label: "Upcoming CAs", value: upcomingCaCount },
    { label: "No-show rate", value: `${noShowRate}%` },
  ];

  const tabs = [
    { id: "tutors", label: "Tutors", count: pendingCount },
    { id: "cas", label: "CA dates", count: upcomingCaCount },
    { id: "modules", label: "Modules", count: modules.length },
  ];

  return (
    <div>
      <div className="page-head">
        <h1>
          Staff <em>panel</em>
        </h1>
        <p className="muted">
          Hi {adminUser.name}. Approve tutors, plan tutoring around CA dates and keep the module list up to date.
        </p>
      </div>

      <StatCards stats={stats} />

      {noShowRate >= 20 && (
        <p className="notice status-notice">
          ⚠️ {noShowRate}% of finished sessions were no-shows. Consider following up with those students.
        </p>
      )}

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />

      {/* Only the selected tab's content is shown */}
      {activeTab === "tutors" && (
        // Member 1 (Part 1): approve / reject / revoke tutors. See components/StaffTutorsTab.js
        <StaffTutorsTab users={users} onSetTutorStatus={onSetTutorStatus} onViewProfile={onViewProfile} />
      )}

      {activeTab === "cas" && (
        <CaDateManager
          assessments={assessments}
          modules={modules}
          slots={slots}
          sessions={sessions}
          onAddAssessment={onAddAssessment}
          onDeleteAssessment={onDeleteAssessment}
        />
      )}

      {activeTab === "modules" && (
        <ModuleManager
          modules={modules}
          tutorProfiles={tutorProfiles}
          sessions={sessions}
          assessments={assessments}
          onAddModule={onAddModule}
          onDeleteModule={onDeleteModule}
        />
      )}
    </div>
  );
}

export default AdminPage;
