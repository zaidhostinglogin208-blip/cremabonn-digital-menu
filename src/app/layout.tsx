import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "CREMABONN | Cafe · Bakery · More",
  description: "Explore the CREMABONN Cafe & Bakery menu at Infinity Benchmark, Salt Lake Sector V, Kolkata."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
