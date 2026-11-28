
import "./globals.css";

export const metadata = {
  title: "Kishor Karthik",
  description:
    "Personal website of Kishor Karthik — student at IIT Madras interested in software engineering and data science.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
