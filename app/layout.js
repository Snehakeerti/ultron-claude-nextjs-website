import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './globals.css';

export const metadata = {
  title: 'TechCore Service Center | Professional Computer Repair & IT Solutions',
  description: 'Expert computer repair, hardware upgrades, data recovery, and IT support services. TechCore — Where Technology Meets Precision.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
