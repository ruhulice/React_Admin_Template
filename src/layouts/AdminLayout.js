import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AdminLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ flexShrink: 0, height: "100vh", margin: 0 }}>
        <Sidebar />
      </div>

      {/* Main Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          margin: 0,
        }}
      >
        {/* Navbar */}
        <div style={{ flexShrink: 0 }}>
          <Navbar />
        </div>

        {/* Page Content */}
        <div
          style={{
            flexGrow: 1,
            padding: 10,
            margin: 0,
            backgroundColor: "#bac9b56e",
          }}
        >
          {children}
        </div>

        {/* Footer */}
        <div style={{ flexShrink: 0, margin: 0 }}>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

// import Sidebar from "../components/Sidebar";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// const AdminLayout = ({ children }) => {
//   return (
//     <div className="d-flex flex-column min-vh-100">
//       <div className="d-flex flex-grow-1">
//         <Sidebar />
//         <div className="flex-grow-1 d-flex flex-column">
//           <Navbar />
//           <div className="p-4 flex-grow-1">{children}</div>
//           <Footer />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminLayout;
