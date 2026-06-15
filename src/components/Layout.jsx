import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <Navbar />

        <div className="p-6 md:p-8">{children}</div>
      </div>
    </div>
  );
}
