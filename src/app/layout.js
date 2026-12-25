
import "./globals.css";
import WebMCP from "../components/WebMCP";

export const metadata = {
  metadataBase: new URL("https://kishorkarthik.github.io"),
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
          content="AmP7jJdCv+sk5rwV/7muWGY/wiEs1BtQqn1s7kw3RbiNLmTmF+lq/sqrIpmpalaTnf2csrU2yDB2wbju3slNJQUAAABXeyJvcmlnaW4iOiJodHRwczovL2tpc2hvcmthcnRoaWsuZ2l0aHViLmlvOjQ0MyIsImZlYXR1cmUiOiJXZWJNQ1AiLCJleHBpcnkiOjE4MDYzNjQ4MDB9"
        />
      </head>
      <body>
        <WebMCP />
        {children}
      </body>
    </html>
  );
}
