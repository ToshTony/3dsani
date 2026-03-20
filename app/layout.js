import './globals.css';

export const metadata = {
  title: 'SaniBook',
  description: 'Transforming sanitation through data and innovation',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
