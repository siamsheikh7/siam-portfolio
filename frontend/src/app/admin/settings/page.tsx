"use client";

import { useState } from "react";
import { Settings, Save, Key, Globe, Database } from "lucide-react";

export default function AdminSettingsPage() {
  const [githubToken, setGithubToken] = useState("");
  const [vercelToken, setVercelToken] = useState("");
  const [clientUrl, setClientUrl] = useState("http://localhost:3000");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#351525]">Settings</h1>

      <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
        <h2 className="text-sm font-bold text-[#351525] mb-4 flex items-center gap-2">
          <Key size={16} className="text-[#A52D50]" /> API Credentials
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#351525]/70 mb-1.5">GitHub Personal Access Token</label>
            <input
              type="password"
              value={githubToken}
              onChange={(e) => setGithubToken(e.target.value)}
              placeholder="ghp_..."
              className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2.5 text-sm outline-none focus:border-[#A52D50]"
            />
            <p className="mt-1 text-[10px] text-[#351525]/40">
              Required for GitHub repository sync. Set in backend .env as GITHUB_TOKEN.
            </p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#351525]/70 mb-1.5">Vercel API Token</label>
            <input
              type="password"
              value={vercelToken}
              onChange={(e) => setVercelToken(e.target.value)}
              placeholder="vercel_..."
              className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2.5 text-sm outline-none focus:border-[#A52D50]"
            />
            <p className="mt-1 text-[10px] text-[#351525]/40">
              Required for Vercel deployment sync. Set in backend .env as VERCEL_TOKEN.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
        <h2 className="text-sm font-bold text-[#351525] mb-4 flex items-center gap-2">
          <Globe size={16} className="text-[#A52D50]" /> Client Configuration
        </h2>
        <div>
          <label className="block text-xs font-semibold text-[#351525]/70 mb-1.5">Client URL</label>
          <input
            type="text"
            value={clientUrl}
            onChange={(e) => setClientUrl(e.target.value)}
            className="w-full rounded-xl border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2.5 text-sm outline-none focus:border-[#A52D50]"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-[#351525]/[0.09] bg-white p-6">
        <h2 className="text-sm font-bold text-[#351525] mb-4 flex items-center gap-2">
          <Database size={16} className="text-[#A52D50]" /> Database
        </h2>
        <p className="text-sm text-[#351525]/60">
          MongoDB connection is configured via MONGODB_URI in the backend .env file.
          Ensure your MongoDB instance is running and accessible.
        </p>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-xl bg-[#A52D50] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8E2343]"
        >
          <Save size={16} />
          {saved ? "Saved!" : "Save Settings"}
        </button>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h3 className="text-sm font-bold text-amber-800 mb-2">Note</h3>
        <p className="text-xs text-amber-700">
          Credentials are stored in the backend .env file, not in the browser. This page is for reference only.
          Update your .env file and restart the backend server for changes to take effect.
        </p>
      </div>
    </div>
  );
}
