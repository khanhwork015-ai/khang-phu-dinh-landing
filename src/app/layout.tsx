import type { Metadata, Viewport } from "next";
import { Sansita_Swashed } from "next/font/google";
import "./globals.css";
import { base } from "./data";

// Một font duy nhất cho cả trang, đủ mọi độ đậm
const font = Sansita_Swashed({ subsets: ["vietnamese", "latin"], variable: "--font" });

export const metadata: Metadata = {
  title: "Khang Phú Dinh | Thiết kế kiến trúc, nội thất và xây nhà",
  description: "Xem trọn ngôi nhà bằng phối cảnh 3D trước khi xây. Khang Phú Dinh thiết kế kiến trúc, nội thất và thi công nhà ở. Gọi 0839 39 79 59.",
  icons: { icon: `${base}/icon.svg` },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#cfe0ee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
