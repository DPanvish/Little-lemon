// Shared layout wrapper for all pages
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <>
      {/* Global header */}
      <Header />
      {/* Route content */}
      <main>{children}</main>
      {/* Global footer */}
      <Footer />
    </>
  );
};

export default Layout;
