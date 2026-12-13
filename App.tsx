import { useState, type CSSProperties } from "react";

type Status = "مدفوع" | "معلق" | "متأخر";
type Order = { id: number; client: string; total: number; status: Status };

const orders: Order[] = [
  { id: 1001, client: "مكتبة النور", total: 4200, status: "مدفوع" },
  { id: 1002, client: "عيادة الشفاء", total: 7800, status: "معلق" },
  { id: 1003, client: "مطعم البيت", total: 2650, status: "متأخر" },
  { id: 1004, client: "معرض الأمل", total: 9100, status: "مدفوع" },
  { id: 1005, client: "صيدلية الحياة", total: 3300, status: "مدفوع" },
  { id: 1006, client: "مخبز السنابل", total: 1500, status: "معلق" },
  { id: 1007, client: "ورشة الإتقان", total: 5900, status: "متأخر" },
];

const colors: Record<Status, string> = { مدفوع: "#1b7f5c", معلق: "#a86400", متأخر: "#b3263e" };
const statuses = Object.keys(colors) as Status[];
const money = (n: number) => `${n.toLocaleString("en-US")} ج.م`;
const sum = (list: Order[]) => list.reduce((t, o) => t + o.total, 0);
const PAGE_SIZE = 5;

const box: CSSProperties = { background: "#fff", border: "1px solid #d9dfea", borderRadius: 8, padding: 16 };
const control: CSSProperties = { padding: "8px 12px", borderRadius: 6, border: "1px solid #b9c2d3", font: "inherit" };

export default function App() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<Status | "الكل">("الكل");
  const [page, setPage] = useState(0);

  const filtered = orders.filter(
    (o) => o.client.includes(search.trim()) && (status === "الكل" || o.status === status)
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const rows = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  return (
    <main dir="rtl" style={{ minHeight: "100vh", background: "#f3f5f9", color: "#172036", fontFamily: "Tahoma, sans-serif", padding: 16 }}>
      <div style={{ maxWidth: 800, margin: "0 auto", display: "grid", gap: 16 }}>
        <h1 style={{ margin: 0 }}>لوحة الفواتير</h1>

        <section style={{ ...box, display: "grid", gap: 12 }}>
          <strong>إجمالي الفواتير: {money(sum(orders))}</strong>
          {statuses.map((s) => {
            const value = sum(orders.filter((o) => o.status === s));
            return (
              <div key={s}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{s}</span>
                  <span>{money(value)}</span>
                </div>
                <div style={{ height: 8, background: "#e8ecf3", borderRadius: 4 }}>
                  <div style={{ width: `${(value / sum(orders)) * 100}%`, height: "100%", background: colors[s], borderRadius: 4 }} />
                </div>
              </div>
            );
          })}
        </section>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            style={{ ...control, flex: 1, minWidth: 180 }}
            placeholder="ابحث باسم العميل"
            aria-label="ابحث باسم العميل"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(0); }}
          />
          <select
            style={control}
            aria-label="حالة الفاتورة"
            value={status}
            onChange={(e) => { setStatus(e.target.value as Status | "الكل"); setPage(0); }}
          >
            {["الكل", ...statuses].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <section style={{ ...box, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "right", whiteSpace: "nowrap" }}>
            <thead>
              <tr>{["رقم", "العميل", "المبلغ", "الحالة"].map((h) => <th key={h} style={{ padding: 8 }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id} style={{ borderTop: "1px solid #e8ecf3" }}>
                  <td style={{ padding: 8 }}>{o.id}</td>
                  <td style={{ padding: 8 }}>{o.client}</td>
                  <td style={{ padding: 8 }}>{money(o.total)}</td>
                  <td style={{ padding: 8, color: colors[o.status], fontWeight: 700 }}>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <p>مفيش نتائج. جرّب اسم تاني أو اختار "الكل".</p>}
        </section>

        <nav style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center" }}>
          <button style={control} disabled={page === 0} onClick={() => setPage(page - 1)}>السابق</button>
          <span>صفحة {page + 1} من {pages}</span>
          <button style={control} disabled={page + 1 >= pages} onClick={() => setPage(page + 1)}>التالي</button>
        </nav>
      </div>
    </main>
  );
}
