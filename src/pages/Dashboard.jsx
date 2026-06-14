import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";

function Dashboard() {
  return (
    <div className="flex h-screen bg-slate-950 text-white">
      <Sidebar />
      <ChatBox />
    </div>
  );
}

export default Dashboard;