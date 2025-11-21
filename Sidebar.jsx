import React from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import { UploadPanel } from "./UploadPanel";
import { UploadIcon, ShareIcon, ExportIcon } from "./Icons";

export function Sidebar({ onUploaded }) {
  return (
    <aside className="col-span-3 space-y-4">
      <Card className="bg-gradient-to-b from-blue-50 to-white p-4 shadow-lg">
        <UploadPanel onUploaded={onUploaded} />
        <div className="mt-4 space-y-2">
          <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <UploadIcon /> Request Audit
          </Button>
          <Button className="flex items-center gap-2 border border-blue-500 text-blue-600 hover:bg-blue-50">
            <ShareIcon /> Share with Counsel
          </Button>
          <Button className="flex items-center gap-2 border border-gray-300 hover:bg-gray-100">
            <ExportIcon /> Export Portfolio
          </Button>
        </div>
      </Card>
    </aside>
  );
}
