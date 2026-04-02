import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import DashboardStats from "../../components/admin/DashboardStats";
import InventoryList from "../../components/admin/InventoryList";
import LoadingSkeleton from "../../components/shared/LoadingSkeleton";
import PageTransition from "../../components/shared/PageTransition";
import { logoutUser } from "../../firebase/auth";
import { useInventory } from "../../hooks/useInventory";
import { useAuth } from "../../hooks/useAuth.jsx";
import { useRates } from "./shared";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { items, loading } = useInventory();
  const { rates, loading: ratesLoading } = useRates();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  const stats = useMemo(() => {
    const categories = new Set(items.map((item) => item.category));
    return {
      totalItems: items.length,
      categories: categories.size,
      goldRate: rates?.goldRate || 0,
      lastUpdated: rates?.lastUpdated?.toDate ? rates.lastUpdated.toDate().toLocaleString("en-IN") : "Not updated",
    };
  }, [items, rates]);

  const handleSignOut = async () => {
    await logoutUser();
    toast.success("Signed out successfully.");
    navigate("/login");
  };

  return (
    <PageTransition className="min-h-screen md:flex">
      <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} onSignOut={handleSignOut} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Admin Dashboard</p>
            <h1 className="mt-3 font-display text-4xl text-text">Welcome, {profile?.username || "Admin"}</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">Monitor inventory growth, search recent pieces, and review live rate updates across your showroom.</p>
          </div>

          {loading || ratesLoading ? <LoadingSkeleton className="h-36 w-full" /> : <DashboardStats stats={stats} />}
          {loading ? <LoadingSkeleton className="h-[420px] w-full" /> : <InventoryList items={items} search={search} setSearch={setSearch} />}
        </div>
      </main>
    </PageTransition>
  );
}
