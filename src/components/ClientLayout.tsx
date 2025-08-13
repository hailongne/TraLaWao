import { Outlet } from "react-router-dom";
import { Header } from "./Header/Header";
import Footer from "./Footer/Footer";

const ClientLayout = () => {
  return (
    <div>
      <Header />
      <main id="container">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default ClientLayout;
