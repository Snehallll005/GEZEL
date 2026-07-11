import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <Sidebar />

      <main className="min-h-screen px-5 pb-10 pt-20 lg:ml-72 lg:px-8 lg:pt-8">
        <Outlet />
      </main>
    </div>
  );
}