import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

export default function UserLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark">
      
      {/* Header */}
      <Header />

      {/* Page Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
