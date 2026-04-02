import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import ItemCreationForm from "../../components/staff/ItemCreationForm";
import QRCodeDisplay from "../../components/staff/QRCodeDisplay";
import GoldBorderCard from "../../components/shared/GoldBorderCard";
import LoadingSkeleton from "../../components/shared/LoadingSkeleton";
import Navbar from "../../components/shared/Navbar";
import PageTransition from "../../components/shared/PageTransition";
import { logoutUser } from "../../firebase/auth";
import { useAuth } from "../../hooks/useAuth.jsx";
import { useInventory } from "../../hooks/useInventory";

export default function StaffPanel() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { items, loading } = useInventory({ createdBy: user?.uid, limitCount: 12 });
  const [createdItem, setCreatedItem] = useState(null);

  const handleSignOut = async () => {
    await logoutUser();
    toast.success("Signed out successfully.");
    navigate("/login");
  };

  return (
    <PageTransition className="min-h-screen">
      <Navbar title={profile?.username || "Staff Panel"} subtitle="Staff Workspace" onSignOut={handleSignOut} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <ItemCreationForm userId={user?.uid} onCreated={(item, resetForm) => { setCreatedItem(item); resetForm(); }} />

            <GoldBorderCard className="p-6">
              <h3 className="font-display text-2xl text-text">Past Items</h3>
              <p className="mt-2 text-sm text-muted">Your recently created pieces, each with quick QR reference.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {loading ? Array.from({ length: 4 }).map((_, index) => <LoadingSkeleton key={index} className="h-32 w-full" />) : items.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-border bg-primary/40 p-4">
                    <p className="font-mono text-sm text-accent">{item.sku}</p>
                    <p className="mt-2 text-text">{item.category}</p>
                    <p className="mt-1 text-sm text-muted">{item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString("en-IN") : "Pending"}</p>
                    <div className="mt-4 inline-flex rounded-2xl bg-white p-2">
                      <QRCodeCanvas value={item.qrData} size={80} />
                    </div>
                  </div>
                ))}
              </div>
            </GoldBorderCard>
          </div>

          <QRCodeDisplay item={createdItem} onReset={() => setCreatedItem(null)} />
        </div>
      </main>
    </PageTransition>
  );
}
