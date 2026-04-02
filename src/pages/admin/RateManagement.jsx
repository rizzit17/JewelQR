import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import RateManager from "../../components/admin/RateManager";
import LoadingSkeleton from "../../components/shared/LoadingSkeleton";
import PageTransition from "../../components/shared/PageTransition";
import { logoutUser } from "../../firebase/auth";
import { useAuth } from "../../hooks/useAuth.jsx";
import { useRates } from "./shared";

export default function RateManagement() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { rates, loading } = useRates();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    await logoutUser();
    toast.success("Signed out successfully.");
    navigate("/login");
  };

  return (
    <PageTransition className="min-h-screen md:flex">
      <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} onSignOut={handleSignOut} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-6xl">
          {loading ? <LoadingSkeleton className="h-[520px] w-full" /> : <RateManager rates={rates} userId={user?.uid} />}
        </div>
      </main>
    </PageTransition>
  );
}
