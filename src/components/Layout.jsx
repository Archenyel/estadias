// src/components/Layout.jsx
import { Navbar } from "./Navbar";

export const Layout = ({ children }) => {
  return (
    <>
      {/* El Navbar se renderiza aquí una sola vez */}
      <Navbar title="IngeniCCa" />
      
      <main className="container mt-4">
        {children}
      </main>
    </>
  );
};