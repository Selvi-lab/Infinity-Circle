import "./globals.css";

export const metadata = {
  title: "Forever Circle | Four Hearts, One Family",
  description: "A cinematic digital memory of Raju, Selvi, Vedha and Ravi."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
