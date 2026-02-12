import { useState } from "react";
import { Sidebar } from "./components/dashboard/Sidebar";
import { URLInputScreen } from "./components/dashboard/URLInputScreen";
import { DashboardScreen } from "./components/dashboard/DashboardScreen";
import { ChangeDetectionScreen } from "./components/dashboard/ChangeDetectionScreen";
import { AISummaryScreen } from "./components/dashboard/AISummaryScreen";
import { HistoryTimelineScreen } from "./components/dashboard/HistoryTimelineScreen";

type Screen = "input" | "dashboard" | "changes" | "summary" | "history" | "settings";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("input");

  const handleURLSubmit = (url: string) => {
    console.log("Monitoring URL:", url);
    setCurrentScreen("dashboard");
  };

  const handleViewChanges = (docId: string) => {
    console.log("Viewing changes for document:", docId);
    setCurrentScreen("changes");
  };

  const handleViewSummary = () => {
    setCurrentScreen("summary");
  };

  const handleCompareVersion = (versionId: string) => {
    console.log("Comparing version:", versionId);
    setCurrentScreen("changes");
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "input":
        return <URLInputScreen onSubmit={handleURLSubmit} />;
      case "dashboard":
        return <DashboardScreen onViewChanges={handleViewChanges} />;
      case "changes":
        return (
          <ChangeDetectionScreen
            onBack={() => setCurrentScreen("dashboard")}
            onViewSummary={handleViewSummary}
          />
        );
      case "summary":
        return <AISummaryScreen onBack={() => setCurrentScreen("changes")} />;
      case "history":
        return (
          <HistoryTimelineScreen
            onBack={() => setCurrentScreen("dashboard")}
            onCompare={handleCompareVersion}
          />
        );
      case "settings":
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-2">Configuration options coming soon...</p>
          </div>
        );
      default:
        return <URLInputScreen onSubmit={handleURLSubmit} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen !== "input" && (
        <Sidebar currentScreen={currentScreen} onNavigate={(screen) => setCurrentScreen(screen as Screen)} />
      )}
      
      <main className={currentScreen !== "input" ? "ml-64" : ""}>
        {renderScreen()}
      </main>
    </div>
  );
}
