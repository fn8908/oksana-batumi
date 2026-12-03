import { Oswald, Yellowtail } from "next/font/google";
import "./vice.css";

// Неоновая версия (20.11-03.12.2026 была главной); с 03.12 снова классика, неон закрыт от поиска
export const metadata = { robots: { index: false, follow: false } };

// Узкий тяжёлый гротеск - как подписи и интерфейс в GTA; латиница + кириллица
const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

// Рукописный курсив под вывеску "Welcome to Batumi" (как Vice City на обложке)
const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
});

export default function ViceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`vice ${oswald.variable} ${yellowtail.variable}`}>
      {children}
    </div>
  );
}
