import { useMemo, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, Printer, Search } from "lucide-react";
import GoldBorderCard from "../shared/GoldBorderCard";

function downloadCanvas(id, fileName) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = fileName;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function InventoryList({ items, search, setSearch }) {
  const [page, setPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const itemsPerPage = 10;

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) => item.sku?.toLowerCase().includes(query) || item.category?.toLowerCase().includes(query));
  }, [items, search]);

  const paginatedItems = filteredItems.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage));

  return (
    <>
      <GoldBorderCard className="p-5 sm:p-6" id="inventory">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl text-text">Inventory</h2>
            <p className="mt-2 text-sm text-muted">Review the latest jewelry pieces and open their QR compositions.</p>
          </div>
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={16} />
            <input aria-label="Search inventory" className="luxury-input pl-11" placeholder="Search by SKU or category" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} />
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                {["SKU", "Category", "Gold Purity", "Gold Weight", "Diamonds", "Created", "QR"].map((heading) => (
                  <th key={heading} className="px-3 py-4 font-medium">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedItems.map((item) => (
                <tr key={item.id} className="border-t border-border text-text">
                  <td className="px-3 py-4 font-mono">{item.sku}</td>
                  <td className="px-3 py-4">{item.category}</td>
                  <td className="px-3 py-4">{item.goldPurity}</td>
                  <td className="px-3 py-4">{item.goldWeight} g</td>
                  <td className="px-3 py-4">{item.diamonds?.length || 0}</td>
                  <td className="px-3 py-4">{item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString("en-IN") : "Pending"}</td>
                  <td className="px-3 py-4"><button type="button" className="luxury-button px-4 py-2 text-xs" onClick={() => setSelectedItem(item)}>View QR</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-sm text-muted">Showing {(page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredItems.length)} of {filteredItems.length}</p>
          <div className="flex gap-2">
            <button type="button" className="min-h-11 rounded-2xl border border-border px-4 text-sm" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</button>
            <button type="button" className="min-h-11 rounded-2xl border border-border px-4 text-sm" disabled={page === totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}>Next</button>
          </div>
        </div>
      </GoldBorderCard>

      {selectedItem ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <GoldBorderCard className="max-h-[90vh] w-full max-w-lg overflow-auto p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl text-text">QR Composition</h3>
                <p className="mt-1 font-mono text-sm text-muted">{selectedItem.sku}</p>
              </div>
              <button type="button" className="text-sm text-muted" onClick={() => setSelectedItem(null)}>Close</button>
            </div>
            <div className="mt-6 flex justify-center rounded-3xl bg-white p-5">
              <QRCodeCanvas id="admin-qr-preview" value={selectedItem.qrData} size={240} includeMargin />
            </div>
            <div className="mt-6 space-y-2 text-sm text-muted">
              <p><span className="text-text">Category:</span> {selectedItem.category}</p>
              <p><span className="text-text">Purity:</span> {selectedItem.goldPurity}</p>
              <p><span className="text-text">Gold Weight:</span> {selectedItem.goldWeight} g</p>
              <p><span className="text-text">Diamonds:</span> {selectedItem.diamonds?.length || 0}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" className="luxury-button flex-1 gap-2" onClick={() => downloadCanvas("admin-qr-preview", `${selectedItem.sku}.png`)}>
                <Download size={16} />
                Download QR
              </button>
              <button type="button" className="min-h-11 flex-1 rounded-2xl border border-border px-4 text-sm" onClick={() => window.print()}>
                <Printer size={16} className="mr-2 inline" />
                Print QR
              </button>
            </div>
          </GoldBorderCard>
        </div>
      ) : null}
    </>
  );
}
