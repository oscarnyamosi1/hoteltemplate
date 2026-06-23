import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Link } from "wouter";
import { TrendingUp, Users, BedDouble, Calendar, Shield, AlertCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useGetAdminDashboard, useListBookings, useListRooms } from "@/hooks/useApi";

const FALLBACK_STATS = { totalRevenue: 4280000, totalBookings: 47, occupancyRate: 73, totalGuests: 94 };
const CHART_DATA = [
  { month: "Jan", revenue: 320000 }, { month: "Feb", revenue: 480000 }, { month: "Mar", revenue: 560000 },
  { month: "Apr", revenue: 420000 }, { month: "May", revenue: 680000 }, { month: "Jun", revenue: 820000 },
];

const STATUS_STYLES = {
  confirmed: "text-primary bg-primary/10 border-primary/30",
  pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  cancelled: "text-destructive bg-destructive/10 border-destructive/30",
  completed: "text-green-400 bg-green-400/10 border-green-400/30",
};

const FALLBACK_BOOKINGS = [
  { id: 1, guestName: "Sophie Laurent", roomType: "Special Villa", checkIn: "2026-06-06", checkOut: "2026-06-12", totalPrice: 480000, status: "confirmed" },
  { id: 2, guestName: "Marcus Chen", roomType: "Deluxe in the Saburb", checkIn: "2026-06-06", checkOut: "2026-06-09", totalPrice: 195000, status: "confirmed" },
  { id: 3, guestName: "The Nakamura Family", roomType: "Family Beach Villa", checkIn: "2026-06-06", checkOut: "2026-06-13", totalPrice: 1050000, status: "pending" },
];

export default function Admin() {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState("overview");

  const { data: statsData } = useGetAdminDashboard();
  const { data: apiBookings = [] } = useListBookings();
  const { data: apiRooms = [] } = useListRooms();

  const stats = statsData || FALLBACK_STATS;
  const bookings = apiBookings.length > 0 ? apiBookings.slice(0, 10) : FALLBACK_BOOKINGS;
  const rooms = apiRooms.length > 0 ? apiRooms : [];
  const totalRev = typeof stats.totalRevenue === "number" ? stats.totalRevenue : parseFloat(stats.totalRevenue || 0);

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center max-w-md px-6">
          <AlertCircle size={40} className="text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Access Restricted</h2>
          <p className="text-muted-foreground mb-6">Admin portal requires administrator privileges.</p>
          <Link href="/"><button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl">Return Home</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="max-w-7xl mx-auto px-6 py-8 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-primary text-xs tracking-widest uppercase mb-1">Management</p>
            <h1 className="text-3xl font-bold">Admin Portal</h1>
          </div>
          <Link href="/super-admin">
            <button className="flex items-center gap-2 glass border border-secondary/30 text-secondary px-4 py-2 rounded-xl text-sm hover:bg-secondary/10 transition-all">
              <Shield size={14} /> Super Admin
            </button>
          </Link>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Revenue", value: `Ksh ${(totalRev / 1000).toFixed(0)}K`, icon: TrendingUp, color: "text-primary" },
            { label: "Total Bookings", value: stats.totalBookings, icon: Calendar, color: "text-secondary" },
            { label: "Occupancy Rate", value: `${stats.occupancyRate}%`, icon: BedDouble, color: "text-primary" },
            { label: "Total Guests", value: stats.totalGuests, icon: Users, color: "text-secondary" },
          ].map(s => (
            <div key={s.label} className="glass rounded-2xl p-5 border border-border">
              <s.icon size={20} className={`${s.color} mb-3`} />
              <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Revenue chart */}
        <div className="glass rounded-2xl p-6 border border-border mb-8">
          <h2 className="text-lg font-semibold mb-5">Monthly Revenue (Ksh)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={CHART_DATA} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} />
              <Tooltip formatter={(v) => [`Ksh ${v.toLocaleString()}`, "Revenue"]}
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }}
                labelStyle={{ color: "hsl(var(--foreground))" }} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {["overview", "bookings", "rooms"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition-all ${tab === t ? "bg-primary text-primary-foreground" : "glass border border-border text-muted-foreground hover:text-foreground"}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === "bookings" && (
          <div className="glass rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 border-b border-border">
                  <tr>
                    {["Ref","Guest","Room","Check-in","Check-out","Total","Status"].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {bookings.map(b => {
                    const price = typeof b.totalPrice === "number" ? b.totalPrice : parseFloat(b.totalPrice || 0);
                    return (
                      <tr key={b.id} className="hover:bg-primary/5 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs text-muted-foreground">#{b.id}</td>
                        <td className="px-4 py-3 font-medium whitespace-nowrap">{b.guestName}</td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{b.roomType || "—"}</td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{new Date(b.checkIn).toLocaleDateString()}</td>
                        <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">{new Date(b.checkOut).toLocaleDateString()}</td>
                        <td className="px-4 py-3 font-semibold text-primary whitespace-nowrap">Ksh {price.toLocaleString()}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLES[b.status] || STATUS_STYLES.confirmed}`}>{b.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "rooms" && (
          <div className="glass rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 border-b border-border">
                  <tr>
                    {["Room","Type","Capacity","Price/Night","Status"].map(h => (
                      <th key={h} className="text-left px-4 py-3 text-xs text-muted-foreground uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(rooms.length > 0 ? rooms : FALLBACK_BOOKINGS.map((b,i) => ({ id: i, name: b.roomType || "Room", type: "deluxe", capacity: 2, pricePerNight: 65000, available: true }))).map(r => {
                    const price = typeof r.pricePerNight === "number" ? r.pricePerNight : parseFloat(r.pricePerNight || 0);
                    return (
                      <tr key={r.id} className="hover:bg-primary/5 transition-colors">
                        <td className="px-4 py-3 font-medium">{r.name}</td>
                        <td className="px-4 py-3 text-muted-foreground capitalize">{r.type}</td>
                        <td className="px-4 py-3 text-muted-foreground">{r.capacity} guests</td>
                        <td className="px-4 py-3 font-semibold text-primary">Ksh {price.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${r.available ? "text-green-400 bg-green-400/10 border-green-400/30" : "text-red-400 bg-red-400/10 border-red-400/30"}`}>
                            {r.available ? "Available" : "Occupied"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "overview" && (
          <div className="glass rounded-2xl p-5 border border-border">
            <h2 className="font-semibold mb-4 text-sm">Recent Bookings</h2>
            <div className="space-y-3">
              {bookings.slice(0, 5).map(b => {
                const price = typeof b.totalPrice === "number" ? b.totalPrice : parseFloat(b.totalPrice || 0);
                return (
                  <div key={b.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="font-medium text-sm">{b.guestName}</p>
                      <p className="text-xs text-muted-foreground">{b.roomType || "Accommodation"} · {new Date(b.checkIn).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-sm text-primary">Ksh {price.toLocaleString()}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLES[b.status] || STATUS_STYLES.confirmed}`}>{b.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
