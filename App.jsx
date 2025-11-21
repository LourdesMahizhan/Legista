import React, { useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { DocumentList } from "./components/DocumentList";
import { RiskPanel } from "./components/RiskPanel";
import { Card } from "./components/Card";
import { ActivityTimeline } from "./components/ActivityTimeline";
import { AdvisoryQuery } from "./components/AdvisoryQuery";
import { StatsCard } from "./components/StatsCard";
import { LegalDocumentEditor } from "./components/LegalDocumentEditor";

export default function App() {
  const [tab, setTab] = useState("business");
  const [docs, setDocs] = useState([
    { id: 1, name: "Patent.pdf", type: "PDF" },
    { id: 2, name: "NDA.docx", type: "DOCX" },
  ]);
  const [selected, setSelected] = useState(docs[0]);

  const handleUploaded = (file) => {
    setDocs([...docs, { id: docs.length + 1, name: file.name, type: file.type }]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Header tab={tab} setTab={setTab} />

      {/* Main Layout */}
      <main className="grid grid-cols-12 gap-6 p-6 flex-1">
        {/* Left Sidebar */}
        <Sidebar onUploaded={handleUploaded} />

        {/* Center Section */}
        <section className="col-span-6 space-y-6">
          {/* Document List */}
          <DocumentList docs={docs} onSelect={setSelected} />

          {/* Dashboard Stats */}
          <div className="grid grid-cols-3 gap-4">
            <StatsCard title="Total Documents" value={docs.length} />
            <StatsCard title="Active Risks" value={5} />
            <StatsCard title="Pending Queries" value={2} />
          </div>

          {/* Legal Document Editor */}
          <Card>
            <LegalDocumentEditor />
          </Card>

          {/* Activity Timeline & Notifications */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <h4 className="font-semibold text-slate-700 mb-2">Activity Timeline</h4>
              <ActivityTimeline
                activities={[
                  "Policy Audit Completed",
                  "Risk Analysis Updated",
                  "NDA Reviewed",
                  "Contract Approved",
                ]}
              />
            </Card>

            <Card>
              <h4 className="font-semibold text-slate-700 mb-2">Notifications</h4>
              <ul className="space-y-1 text-slate-600 text-sm">
                <li>LegalBERT model updated</li>
                <li>New document uploaded</li>
                <li>Risk report generated</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Right Sidebar */}
        <aside className="col-span-3 flex flex-col h-[calc(100vh-6rem)] gap-4 sticky top-6">
          <RiskPanel selected={selected} />

          {/* Advisory Chat Panel */}
          <Card className="flex-1 flex flex-col">
            <h4 className="font-semibold text-slate-700 mb-2">Chat with Legal Advisor</h4>
            <div className="flex-1 overflow-y-auto">
              <AdvisoryQuery />
            </div>
          </Card>

          {/* System Status at the bottom */}
          <Card>
            <h5 className="font-medium mb-1">System Status</h5>
            <div className="text-xs text-slate-500 mt-2">
              KG nodes: 12,034 • Models: LegalBERT v1 • Last sync: 2h ago
            </div>
          </Card>
        </aside>
      </main>

      {/* Footer */}
      <footer className="text-center p-4 text-xs text-slate-500">
        © {new Date().getFullYear()} Legista — AI Legal Advisor for Business
      </footer>
    </div>
  );
}
