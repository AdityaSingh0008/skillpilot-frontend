import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-indigo-400">
        SkillPilot AI 🚀
      </h1>

      <p className="text-slate-400 mt-4 text-lg">
        AI Career Assistant for B.Tech Students
      </p>

      <button
        onClick={() => navigate("/dashboard")}
        className="mt-8 bg-indigo-600 px-6 py-3 rounded-xl"
      >
        Go to Dashboard
      </button>
    </div>
  );
}

export default Landing;