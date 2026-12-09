import { Inter } from "next/font/google";
import { Sidebar } from "@/components/Sidebar";
import "./globals.css";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});
export const metadata = {
  title: "Grocery Admin panel",
  description: "Grocery Admin panel",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      <body className={`${inter.className}`}>
        <ThemeProvider>
          <div className="mainWrapper flex">
            <div className="sidebarWrapper w-[18%] min-h-screen border-r-[1px] border-[rgba(0,0,0,0.1)] bg-white shadow-md">
              <Sidebar />
            </div>

            <div className="mainContent w-full">

              <Header />
              {children}

            </div>
          </div>
        </ThemeProvider>
      </body>
    </html >
  );
}
