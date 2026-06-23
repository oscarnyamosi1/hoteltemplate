import { useState } from "react";
import { motion } from "framer-motion";
import { Users, BedDouble, ArrowUpDown, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useGetStaffDashboard, useListServiceRequests, useUpdateServiceRequest } from "@/hooks/useApi";

const FALLBACK_STATS = { arrivalsToday: 4, departuresToday: 3, currentOccupancy: 28, totalRooms: 38, pendingRequests: 7 };
const FALLBACK_ARRIVALS = [
  { id: 1, guestName: "Sophie Laurent", roomNumber: "101", roomType: "Special Villa", checkIn: "2026-06-06", checkOut: "2026-06-12", guests: 2, status: "confirmed" },
  { id: 2, guestName: "Marcus Chen", roomNumber: "204", roomType: "Deluxe in the Saburb", checkIn: "2026-06-06", checkOut: "2026-06-09", guests: 2, status: "confirmed" },
  { id: 3, guestName: "The Nakamura Family", roomNumber: "302", roomType: "Family Beach Villa", checkIn: "2026-06-06", checkOut: "2026-06-13", guests: 4, status: "pending" },
  { id: 4, guestName: "Isabelle Moreau", roomNumber: "115", roomType: "Presidential Suite", checkIn: "2026-06-06", checkOut: "2026-06-08", guests: 2, status: "confirmed" },
];
const FALLBACK_REQUESTS = [
  { id: 1, guestName: "Sophie Laurent", roomNumber: "101", type: "extra_towels", description: "Please bring 4 extra beach towels.", status: "pending", createdAt: "2026-06-06T08:00:00Z" },
  { id: 2, guestName: "Marcus Chen", roomNumber: "204", type: "room_service", description: "Fresh fruit platter and green tea, please.", status: "in_progress", createdAt: "2026-06-06T08:30:00Z" },
  { id: 3, guestName: "Isabelle Moreau", roomNumber: "115", type: "turndown", description: "Turndown service at 8 PM with rose petals.", status: "completed", createdAt: "2026-06-06T07:00:00Z" },
];

const STATUS_STYLES = {
  pending: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
  in_progress: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  completed: "text-green-400 bg-green-400/10 border-green-400/30",
  confirmed: "text-primary bg-primary/10 border-primary/30",
};

export default function Staff() {
  const { isStaff } = useAuth();
  const [tab, setTab] = useState("overview");

  const { data: dashData } = useGetStaffDashboard();
  const { data: apiRequests = [] } = useListServiceRequests();
  const updateReq = useUpdateServiceRequest();

  const stats = dashData?.stats || FALLBACK_STATS;
  const arrivals = dashData?.arrivals || FALLBACK_ARRIVALS;
  const requests = apiRequests.length > 0 ? apiRequests : FALLBACK_REQUESTS;

  const occPct = Math.round((stats.currentOccupancy / stats.totalRooms) * 100);

  if (!isStaff) {
    return (
      <div className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center max-w-md px-6">
          <AlertCircle size={40} className="text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Access Restricted</h2>
          <p className="text-muted-foreground mb-6">Staff portal access requires staff or admin role.</p>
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
            <p className="text-primary text-xs tracking-widest uppercase mb-1">Operations</p>
            <h1 className="text-3xl font-bold">Staff Portal</h1>
          </div>
          <div className="text-sm text-muted-foreground">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Arrivals Today", value: stats.arrivalsToday, icon: ArrowUpDown, color: "text-primary" },
            { label: "Departures Today", value: stats.departuresToday, icon: ArrowUpDown, color: "text-secondary" },
            { label: "Occupied Rooms", value: `${stats.currentOccupancy}/${stats.totalRooms}`, icon: BedDouble, color: "text-primary" },
            { label: "Occupancy Rate", value: `${occPct}%`, icon: BedDouble, color: occPct > 80 ? "text-green-400" : "text-yellow-400" },
            { label: "Pending Requests", value: stats.pendingRequests, icon: Clock, color: stats.pendingRequests > 5 ? "text-yellow-400" : "text-green-400" },
          ].map(s => (
            <div key={s.label} className="glass rounded-2xl p-4 border border-border">
              <s.icon size={18} className={`${s.color} mb-2`} />
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {["overview", "arrivals", "requests"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition-all ${tab === t ? "bg-primary text-primary-foreground" : "glass border border-border text-muted-foreground hover:text-foreground"}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Arrivals */}
            <div className="glass rounded-2xl p-5 border border-border">
              <h2 className="font-semibold mb-4 flex items-center gap-2"><ArrowUpDown size={16} className="text-primary" /> Today's Arrivals</h2>
              <div className="space-y-3">
                {arrivals.slice(0, 3).map(a => (
                  <div key={a.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium">{a.guestName}</p>
                      <p className="text-xs text-muted-foreground">{a.roomType} · Room {a.roomNumber}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLES[a.status] || STATUS_STYLES.confirmed}`}>{a.status}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Service requests */}
            <div className="glass rounded-2xl p-5 border border-border">
              <h2 className="font-semibold mb-4 flex items-center gap-2"><Clock size={16} className="text-primary" /> Service Requests</h2>
              <div className="space-y-3">
                {requests.slice(0, 3).map(r => (
                  <div key={r.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium">{r.guestName} <span className="text-muted-foreground">· Rm {r.roomNumber}</span></p>
                      <p className="text-xs text-muted-foreground capitalize">{r.type?.replace(/_/g," ")}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLES[r.status] || STATUS_STYLES.pending}`}>{r.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "arrivals" && (
          <div className="glass rounded-2xl border border-border overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  {["Guest","Room","Check-in","Check-out","Guests","Status"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs text-muted-foreground uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {arrivals.map(a => (
                  <tr key={a.id} className="hover:bg-primary/5 transition-colors">
                    <td className="px-4 py-3 font-medium">{a.guestName}</td>
                    <td className="px-4 py-3 text-muted-foreground">{a.roomType}</td>
                    <td className="px-4 py-3 text-muted-foreground">{new Date(a.checkIn).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-muted-foreground">{new Date(a.checkOut).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-muted-foreground">{a.guests}</td>
                    <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLES[a.status] || STATUS_STYLES.confirmed}`}>{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "requests" && (
          <div className="space-y-3">
            {requests.map(r => (
              <div key={r.id} className="glass rounded-2xl p-5 border border-border">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLES[r.status] || STATUS_STYLES.pending}`}>{r.status}</span>
                      <span className="text-xs text-muted-foreground capitalize">{r.type?.replace(/_/g," ")}</span>
                    </div>
                    <p className="font-medium text-sm">{r.guestName} · Room {r.roomNumber}</p>
                    <p className="text-sm text-muted-foreground mt-1">{r.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {r.status !== "completed" && (
                      <button onClick={() => updateReq.mutate({ pathParams: { id: r.id }, data: { status: "completed" } })}
                        className="flex items-center gap-1.5 text-xs bg-primary/10 text-primary border border-primary/30 px-3 py-1.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all">
                        <CheckCircle size={12} /> Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
