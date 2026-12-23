import { notFound } from "next/navigation";

// Endereços desconhecidos dentro de /en ou /pt caem na nossa página 404.
export default function Missing() {
  notFound();
}
