import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata = {
  metadataBase: new URL('https://nishathruksana.github.io'),
  title: 'Nishath Ruksana, Web/GIS Developer',
  description: 'Nishath Ruksana, Web/GIS Developer in Calgary. Web mapping, PostGIS, Python, REST APIs and Leaflet.',
  icons: { icon: '/headshot.jpg' },
  openGraph: { images: ['/headshot.jpg'], title: 'Nishath Ruksana, Web/GIS Developer' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
