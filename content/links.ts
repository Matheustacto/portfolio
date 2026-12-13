import { contact } from "./shared";
import type { Content } from "./types";

/** WhatsApp and Gmail open with a message already written, in the visitor's language. */
export function getContactLinks(copy: Content["contact"]) {
  const gmail = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: contact.email,
    su: copy.emailSubject,
    body: copy.emailMessage,
  });

  return {
    whatsapp: `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(copy.whatsappMessage)}`,
    email: `https://mail.google.com/mail/?${gmail}`,
    linkedin: contact.linkedin,
  };
}
