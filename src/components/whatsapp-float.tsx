import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppFloat() {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  const href = number
    ? `https://wa.me/${number}?text=${encodeURIComponent("Olá! Gostaria de obter informações sobre atendimento jurídico.")}`
    : "#contato";

  return (
    <a
      href={href}
      target={number ? "_blank" : undefined}
      rel={number ? "noopener noreferrer" : undefined}
      aria-label="Entrar em contato"
      className="whatsapp-float"
    >
      <MessageCircle size={25} strokeWidth={2} />
      <span>Fale conosco</span>
    </a>
  );
}
