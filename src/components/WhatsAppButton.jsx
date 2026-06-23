import { MessageCircle } from "lucide-react";
import { useSettings } from "@/hooks/useApi";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const { data: settings } = useSettings();

  const numbers = settings?.whatsapp_numbers?.split(",").map(n => n.trim()).filter(Boolean) || ["+254700000000"];
  const number = numbers[0]?.replace(/\D/g, "");
  const text = encodeURIComponent("Hello, I'd like to enquire about Junction Hotel & Suites.");

  if (!number) return null;

  return (
    <motion.a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, type: "spring" }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-xl shadow-green-500/30 transition-colors"
      title="Chat on WhatsApp"
    >
      <MessageCircle size={26} className="text-white fill-white" />
    </motion.a>
  );
}
