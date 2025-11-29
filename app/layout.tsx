
import Header from "@/components/client/header";
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* Client Header */}
        <Header/>
        {children}
      </body>
    </html>
  );
}
