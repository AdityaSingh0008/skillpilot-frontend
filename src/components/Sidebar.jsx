function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 border-r border-white/10 p-4">
      <h1 className="text-xl font-bold text-indigo-400 mb-6">
        SkillPilot AI
      </h1>

      <ul className="space-y-4 text-slate-300">
        <li>💬 AI Chat</li>
        <li>🗺️ Roadmap</li>
        <li>📄 Resume Analyzer</li>
      </ul>
    </div>
  );
}

export default Sidebar;