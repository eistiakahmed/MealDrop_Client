import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

export default function PublicLayout({ children }) {
  return (
    <div className="">
      <div className="py-10">
        <Navbar />
      </div>
      <main className="min-h-screen">{children}</main>
      <Footer />
    </div>
  );
}
