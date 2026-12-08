
import "./globals.css";

export const metadata = {
  title: "Kishor Karthik",
  description:
    "Personal site of Kishor Karthik — student at IIT Madras interested in software engineering and data science.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          httpEquiv="origin-trial"
          content="A8W62gtedVIzCloVhf9iXEB76VS+mI+gHX71bQGeecQY06amvTJg/TzP5bkERh59SbasjKkyc3yB8EIKvmYQhgEAAAB+eyJvcmlnaW4iOiJodHRwczovL2tpc2hvcmthcnRoaWsuZ2l0aHViLmlvOjQ0MyIsImZlYXR1cmUiOiJXZWJNQ1AiLCJleHBpcnkiOjE4MDYzNjQ4MDAsImlzU3ViZG9tYWluIjp0cnVlLCJpc1RoaXJkUGFydHkiOnRydWV9"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
