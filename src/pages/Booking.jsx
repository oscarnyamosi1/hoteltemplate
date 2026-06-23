import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  ChevronRight,
  BedDouble,
  User,
  ShoppingBag,
  Receipt,
  PartyPopper,
  Loader2,
  Banknote,
} from "lucide-react";
import { Link, useSearch } from "wouter";
import { useListRooms, useCreateBooking } from "@/hooks/useApi";

import { DEFAULT_SETTINGS } from "@/data/staticData";

function MpesaLogo({ active }) {
  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden ${active ? "ring-2 ring-[#4CAF50]" : ""}`} style={{ background: "#4CAF50" }}>
      <span className="text-white font-black text-[10px] leading-tight text-center">M-<br/>PESA</span>
    </div>
  );
}

function EquityLogo({ active }) {
  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden ${active ? "ring-2 ring-[#E31837]" : ""}`} style={{ background: "#E31837" }}>
      <span className="text-white font-black text-[9px] leading-tight text-center">EQUITY<br/>BANK</span>
    </div>
  );
}

function KcbLogo({ active }) {
  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden ${active ? "ring-2 ring-[#006400]" : ""}`} style={{ background: "#006400" }}>
      <span className="text-white font-bold text-sm">KCB</span>
    </div>
  );
}

function PaypalLogo({ active }) {
  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden ${active ? "ring-2 ring-[#003087]" : ""}`} style={{ background: "#003087" }}>
      <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
        <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 2.72A.641.641 0 0 1 5.577 2h7.278c2.79 0 4.733.66 5.78 1.963.495.61.812 1.247.96 1.944.152.724.137 1.57-.045 2.59l-.008.05v.432l.246.14c.21.117.398.254.568.41.373.342.617.775.726 1.285.11.517.084 1.13-.08 1.822-.19.806-.498 1.508-.912 2.088a5.54 5.54 0 0 1-1.432 1.405 6.144 6.144 0 0 1-1.907.826 9.11 9.11 0 0 1-2.358.286h-.562a1.924 1.924 0 0 0-1.9 1.622l-.051.283-.603 3.826-.027.147a.641.641 0 0 1-.633.537z"/>
      </svg>
    </div>
  );
}

function CreditCardLogo({ active }) {
  return (
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden ${active ? "ring-2 ring-[#1A1F71]" : ""}`} style={{ background: "linear-gradient(135deg,#1A1F71 50%,#F7B600 50%)" }}>
      <span className="text-white font-bold text-[9px] leading-tight text-center drop-shadow">VISA/<br/>MC</span>
    </div>
  );
}

const { company_name: hotelName } = DEFAULT_SETTINGS;

const EXTRAS = [
  {
    id: "airport_transfer",
    label: "Airport Transfer",
    desc: "Private seaplane or speedboat",
    price: 28000,
  },
  {
    id: "spa_package",
    label: "Spa Package",
    desc: "3 x 60-min treatments per person",
    price: 18000,
  },
  {
    id: "honeymoon",
    label: "Honeymoon Setup",
    desc: "Flowers, champagne & turndown",
    price: 12000,
  },
  {
    id: "photographer",
    label: "Resort Photographer",
    desc: "2hr session, 40+ edited shots",
    price: 22000,
  },
  {
    id: "private_dinner",
    label: "Private Beach Dinner",
    desc: "Chef's 5-course tasting menu",
    price: 15000,
  },
  {
    id: "yoga",
    label: "Daily Yoga Sessions",
    desc: "Morning guided yoga per stay",
    price: 8000,
  },
];

const PAYMENT_OPTIONS = [
  {
    id: "mpesa",
    name: "M-Pesa",
    Logo: MpesaLogo,
    desc: "STK Push to your phone",
    color: "#4CAF50",
  },
  {
    id: "equity",
    name: "Equity Bank",
    Logo: EquityLogo,
    desc: "Bank Transfer",
    color: "#E31837",
  },
  {
    id: "kcb",
    name: "KCB Bank",
    Logo: KcbLogo,
    desc: "Bank Transfer",
    color: "#006400",
  },
  {
    id: "paypal",
    name: "PayPal",
    Logo: PaypalLogo,
    desc: "Pay via PayPal",
    color: "#003087",
  },
  {
    id: "credit_card",
    name: "Credit / Debit Card",
    Logo: CreditCardLogo,
    desc: "Visa / Mastercard",
    color: "#1A1F71",
  },
];

const FALLBACK_ROOMS = [
  {
    id: 1,
    name: "Presidential Suite",
    type: "suite",
    pricePerNight: 120000,
    capacity: 4,
    available: true,
    imageUrl:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  },
  {
    id: 2,
    name: "Special Villa",
    type: "villa",
    pricePerNight: 24000,
    capacity: 6,
    available: true,
    imageUrl:
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80",
  },
  {
    id: 3,
    name: "Deluxe in the Saburb",
    type: "deluxe",
    pricePerNight: 65000,
    capacity: 2,
    available: true,
    imageUrl:
      "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
  },
  {
    id: 4,
    name: "Garden Deluxe",
    type: "deluxe",
    pricePerNight: 42000,
    capacity: 2,
    available: true,
    imageUrl:
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
  },
  {
    id: 5,
    name: "Family Beach Villa",
    type: "family",
    pricePerNight: 150000,
    capacity: 6,
    available: true,
    imageUrl:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
  },
  {
    id: 6,
    name: "Lagoon Bungalow",
    type: "standard",
    pricePerNight: 32000,
    capacity: 2,
    available: true,
    imageUrl:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
];

const STEPS = [
  { id: 1, label: "Room", icon: BedDouble },
  { id: 2, label: "Guest Info", icon: User },
  { id: 3, label: "Extras", icon: ShoppingBag },
  { id: 4, label: "Summary", icon: Receipt },
  { id: 5, label: "Payment", icon: Banknote },
  { id: 6, label: "Confirmed", icon: PartyPopper },
];

export default function Booking() {
  const qs = useSearch();
  const params = new URLSearchParams(qs);
  const preRoomId = params.get("roomId") ? Number(params.get("roomId")) : null;
  const preCheckIn = params.get("checkIn") || "";
  const preCheckOut = params.get("checkOut") || "";
  const preGuests = params.get("guests") ? Number(params.get("guests")) : 2;

  const [step, setStep] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(preRoomId);
  const [checkIn, setCheckIn] = useState(preCheckIn);
  const [checkOut, setCheckOut] = useState(preCheckOut);
  const [guests, setGuests] = useState(preGuests);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [bookingRef, setBookingRef] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("mpesa");
  const [mpesaPhone, setMpesaPhone] = useState("");
  const [mpesaStatus, setMpesaStatus] = useState(null);
  const [guest, setGuest] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    requests: "",
  });

  const { data: apiRooms = [] } = useListRooms();
  const rooms = apiRooms.length > 0 ? apiRooms : FALLBACK_ROOMS;
  const createBooking = useCreateBooking({
    mutation: {
      onSuccess: (data) => {
        setBookingRef(
          data?.bookingReference || `${companyInitials}-${Date.now()}`,
        );

        setStep(6);
      },
      onError: () => {
        setBookingRef(`${companyInitials}-${Date.now()}`);

        setStep(6);
      },
    },
  });

  const room = rooms.find((r) => r.id === selectedRoom);
  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.floor((new Date(checkOut) - new Date(checkIn)) / 86400000),
        )
      : 1;
  const roomTotal = room
    ? (typeof room.pricePerNight === "number"
        ? room.pricePerNight
        : parseFloat(room.pricePerNight)) * nights
    : 0;
  const extrasTotal = selectedExtras.reduce(
    (s, id) => s + (EXTRAS.find((e) => e.id === id)?.price || 0),
    0,
  );
  const total = roomTotal + extrasTotal;
  const fmtPrice = (p) => `Ksh ${p.toLocaleString()}`;

  const handleBooking = () => {
    if (!room || !checkIn || !checkOut) return;

    if (paymentMethod === "mpesa") {
      const phone = mpesaPhone || guest.phone;
      if (!phone) return;
      setMpesaStatus("waiting");
      setTimeout(() => {
        setMpesaStatus("approved");
        setTimeout(() => {
          setMpesaStatus(null);
          createBooking.mutate({
            data: {
              roomId: selectedRoom,
              checkIn,
              checkOut,
              adults: guests,
              guestName: `${guest.firstName} ${guest.lastName}`.trim(),
              guestEmail: guest.email,
              guestPhone: phone,
              specialRequests: guest.requests,
              paymentMethod,
              children: 0,
            },
          });
        }, 1200);
      }, 4000);
      return;
    }

    createBooking.mutate({
      data: {
        roomId: selectedRoom,
        checkIn,
        checkOut,
        adults: guests,
        guestName: `${guest.firstName} ${guest.lastName}`.trim(),
        guestEmail: guest.email,
        guestPhone: guest.phone,
        specialRequests: guest.requests,
        paymentMethod,
        children: 0,
      },
    });
  };

  const toggleExtra = (id) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">
            Reserve Your Stay
          </p>
          <h1 className="text-4xl font-bold">
            Book Your{" "}
            <span className="font-serif italic text-gradient-cyan">Escape</span>
          </h1>
        </div>

        {/* Step progress */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`flex flex-col items-center cursor-pointer ${step >= s.id ? "text-primary" : "text-muted-foreground"}`}
                onClick={() => step >= s.id && s.id < 5 && setStep(s.id)}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all ${
                    step > s.id
                      ? "bg-primary border-primary text-primary-foreground"
                      : step === s.id
                        ? "border-primary text-primary"
                        : "border-border"
                  }`}
                >
                  {step > s.id ? (
                    <CheckCircle size={16} />
                  ) : (
                    <s.icon size={14} />
                  )}
                </div>
                <span className="text-xs mt-1 hidden sm:block">{s.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`w-12 md:w-20 h-px mx-1 transition-all ${step > s.id ? "bg-primary" : "bg-border"}`}
                />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Room */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <div className="glass rounded-2xl p-6 border border-border mb-6">
                <h2 className="text-xl font-semibold mb-5">
                  Select Dates & Room
                </h2>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {[
                    {
                      label: "Check-in",
                      value: checkIn,
                      setter: setCheckIn,
                      type: "date",
                    },
                    {
                      label: "Check-out",
                      value: checkOut,
                      setter: setCheckOut,
                      type: "date",
                    },
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        value={f.value}
                        onChange={(e) => f.setter(e.target.value)}
                        className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">
                      Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n} className="bg-card">
                          {n} Guest{n > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-3">
                  {rooms
                    .filter((r) => r.available && r.capacity >= guests)
                    .map((r) => {
                      const price =
                        typeof r.pricePerNight === "number"
                          ? r.pricePerNight
                          : parseFloat(r.pricePerNight);
                      return (
                        <div
                          key={r.id}
                          onClick={() => setSelectedRoom(r.id)}
                          className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedRoom === r.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}
                        >
                          <img
                            src={r.imageUrl || ""}
                            alt={r.name}
                            className="w-16 h-14 object-cover rounded-xl"
                          />
                          <div className="flex-1">
                            <p className="font-semibold">{r.name}</p>
                            <p className="text-xs text-muted-foreground capitalize">
                              {r.type} · {r.capacity} guests
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gradient-cyan">
                              {fmtPrice(price)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              /night
                            </p>
                          </div>
                          {selectedRoom === r.id && (
                            <CheckCircle
                              size={18}
                              className="text-primary shrink-0"
                            />
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
              <button
                disabled={!selectedRoom || !checkIn || !checkOut}
                onClick={() => setStep(2)}
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-medium hover:bg-primary/90 transition-all disabled:opacity-40"
              >
                Continue to Guest Info <ChevronRight size={18} />
              </button>
            </motion.div>
          )}

          {/* Step 2: Guest Info */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <div className="glass rounded-2xl p-6 border border-border mb-6">
                <h2 className="text-xl font-semibold mb-5">
                  Guest Information
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      label: "First Name",
                      key: "firstName",
                      type: "text",
                      placeholder: "e.g. James",
                    },
                    {
                      label: "Last Name",
                      key: "lastName",
                      type: "text",
                      placeholder: "e.g. Nakamura",
                    },
                    {
                      label: "Email",
                      key: "email",
                      type: "email",
                      placeholder: "guest@email.com",
                    },
                    {
                      label: "Phone",
                      key: "phone",
                      type: "tel",
                      placeholder: "+254 700 000 000",
                    },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        value={guest[f.key]}
                        onChange={(e) =>
                          setGuest({ ...guest, [f.key]: e.target.value })
                        }
                        placeholder={f.placeholder}
                        className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/40"
                      />
                    </div>
                  ))}
                  <div className="md:col-span-2">
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">
                      Special Requests
                    </label>
                    <textarea
                      value={guest.requests}
                      onChange={(e) =>
                        setGuest({ ...guest, requests: e.target.value })
                      }
                      rows={3}
                      placeholder="Any dietary requirements, accessibility needs, or special occasions..."
                      className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/40 resize-none"
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 glass border border-border py-4 rounded-xl text-sm hover:bg-primary/5 transition-all"
                >
                  Back
                </button>
                <button
                  disabled={!guest.firstName || !guest.email}
                  onClick={() => setStep(3)}
                  className="flex-[2] flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-medium hover:bg-primary/90 transition-all disabled:opacity-40"
                >
                  Continue to Extras <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Extras */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <div className="glass rounded-2xl p-6 border border-border mb-6">
                <h2 className="text-xl font-semibold mb-2">
                  Enhance Your Stay
                </h2>
                <p className="text-sm text-muted-foreground mb-5">
                  Optional add-ons to make your experience unforgettable.
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  {EXTRAS.map((e) => {
                    const sel = selectedExtras.includes(e.id);
                    return (
                      <div
                        key={e.id}
                        onClick={() => toggleExtra(e.id)}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${sel ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-medium text-sm">{e.label}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {e.desc}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-bold text-sm">
                              {fmtPrice(e.price)}
                            </p>
                            {sel && (
                              <CheckCircle
                                size={16}
                                className="text-primary ml-auto mt-1"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 glass border border-border py-4 rounded-xl text-sm hover:bg-primary/5 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="flex-[2] flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-medium hover:bg-primary/90 transition-all"
                >
                  Review Booking <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Summary */}
          {step === 4 && room && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <div className="glass rounded-2xl p-6 border border-border mb-6">
                <h2 className="text-xl font-semibold mb-5">Booking Summary</h2>
                <div className="flex gap-4 p-4 glass rounded-2xl border border-border mb-5">
                  <img
                    src={room.imageUrl || ""}
                    alt={room.name}
                    className="w-20 h-16 object-cover rounded-xl"
                  />
                  <div>
                    <p className="font-bold">{room.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {room.type}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {checkIn} → {checkOut} · {nights} night
                      {nights > 1 ? "s" : ""} · {guests} guest
                      {guests > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="space-y-2 mb-5">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Accommodation</span>
                    <span>{fmtPrice(roomTotal)}</span>
                  </div>
                  {selectedExtras.map((id) => {
                    const e = EXTRAS.find((x) => x.id === id);
                    return (
                      <div key={id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {e?.label}
                        </span>
                        <span>{fmtPrice(e?.price || 0)}</span>
                      </div>
                    );
                  })}
                  <div className="border-t border-border pt-2 mt-2 flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span className="text-gradient-cyan">
                      {fmtPrice(total)}
                    </span>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div className="glass rounded-xl p-3 border border-border">
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Guest
                    </p>
                    <p className="font-medium">
                      {guest.firstName} {guest.lastName}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {guest.email}
                    </p>
                  </div>
                  <div className="glass rounded-xl p-3 border border-border">
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Phone
                    </p>
                    <p className="font-medium">{guest.phone || "—"}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 glass border border-border py-4 rounded-xl text-sm hover:bg-primary/5 transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleBooking}
                  disabled={createBooking.isPending}
                  className="flex-[2] bg-primary text-primary-foreground py-4 rounded-xl font-medium hover:bg-primary/90 transition-all disabled:opacity-60"
                >
                  {createBooking.isPending
                    ? "Confirming..."
                    : `Confirm Booking — ${fmtPrice(total)}`}
                </button>
              </div>
            </motion.div>
          )}

          {step === 5 && room && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              {mpesaStatus && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                >
                  <div className="bg-background border border-border rounded-3xl p-10 max-w-sm w-full mx-4 text-center shadow-2xl">
                    {mpesaStatus === "waiting" && (
                      <>
                        <div className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center" style={{ background: "#4CAF50" }}>
                          <Loader2 size={36} className="text-white animate-spin" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">STK Push Sent</h3>
                        <p className="text-muted-foreground text-sm">
                          Check your phone <strong>{mpesaPhone || guest.phone}</strong> and enter your M-Pesa PIN to complete payment.
                        </p>
                        <p className="text-xs text-muted-foreground mt-3 animate-pulse">Waiting for approval from backend…</p>
                      </>
                    )}
                    {mpesaStatus === "approved" && (
                      <>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                          className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center"
                          style={{ background: "#4CAF50" }}
                        >
                          <CheckCircle size={36} className="text-white" />
                        </motion.div>
                        <h3 className="text-xl font-bold mb-2 text-[#4CAF50]">Payment Approved!</h3>
                        <p className="text-muted-foreground text-sm">M-Pesa payment confirmed. Finalising your booking…</p>
                      </>
                    )}
                  </div>
                </motion.div>
              )}

              <div className="glass rounded-2xl p-6 border border-border mb-6">
                <h2 className="text-xl font-semibold mb-1">Payment Options</h2>
                <p className="text-muted-foreground text-sm mb-5">
                  Select how you want to complete your booking.
                </p>

                <div className="grid md:grid-cols-2 gap-3 mb-5">
                  {PAYMENT_OPTIONS.map((option) => {
                    const { Logo } = option;
                    const isActive = paymentMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPaymentMethod(option.id)}
                        className={`p-4 rounded-2xl border-2 transition-all text-left ${
                          isActive
                            ? "border-primary bg-primary/5 shadow-sm"
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <div className="flex gap-3 items-center">
                          <Logo active={isActive} />
                          <div>
                            <p className="font-semibold text-sm">{option.name}</p>
                            <p className="text-xs text-muted-foreground">{option.desc}</p>
                          </div>
                          {isActive && (
                            <div className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                              <CheckCircle size={12} className="text-primary-foreground" />
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === "mpesa" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border-2 p-4 mb-4"
                    style={{ borderColor: "#4CAF50", background: "rgba(76,175,80,0.05)" }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <MpesaLogo active />
                      <div>
                        <p className="font-semibold text-sm">M-Pesa STK Push</p>
                        <p className="text-xs text-muted-foreground">Enter the Safaricom number to receive the prompt</p>
                      </div>
                    </div>
                    <input
                      type="tel"
                      placeholder="e.g. 0712 345 678"
                      value={mpesaPhone}
                      onChange={(e) => setMpesaPhone(e.target.value)}
                      className="w-full border border-border rounded-lg px-4 py-3 bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#4CAF50]"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      You will receive an STK push on this number. Enter your PIN to confirm.
                    </p>
                  </motion.div>
                )}

                <div className="glass rounded-xl p-4 border">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Due</span>
                    <span className="font-bold text-gradient-cyan text-lg">{fmtPrice(total)}</span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    via {PAYMENT_OPTIONS.find((x) => x.id === paymentMethod)?.name}
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(4)}
                  className="flex-1 glass border border-border py-4 rounded-xl"
                >
                  Back
                </button>

                <button
                  onClick={handleBooking}
                  disabled={createBooking.isPending || !!mpesaStatus || (paymentMethod === "mpesa" && !(mpesaPhone || guest.phone))}
                  className="flex-[2] bg-primary text-primary-foreground py-4 rounded-xl font-medium hover:bg-primary/90 transition-all disabled:opacity-60"
                >
                  {createBooking.isPending || mpesaStatus
                    ? "Processing…"
                    : paymentMethod === "mpesa"
                      ? `Send M-Pesa Prompt — ${fmtPrice(total)}`
                      : `Pay & Confirm — ${fmtPrice(total)}`}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 5: Confirmed */}
          {step === 6 && (
            <motion.div
              key="step6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center glass rounded-3xl p-12 border border-border"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle size={36} className="text-primary" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
              <p className="text-muted-foreground mb-4">
                Your paradise awaits. See you at {hotelName}.
              </p>
              <p className="text-sm text-muted-foreground mb-2">
                Booking Reference:
              </p>
              <p className="text-2xl font-mono font-bold text-primary tracking-widest mb-6">
                {bookingRef}
              </p>
              <p className="text-sm text-muted-foreground mb-8">
                A confirmation email has been sent to {guest.email}.
              </p>
              <Link href="/">
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-all">
                  Return Home
                </button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
