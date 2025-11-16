import React from "react";
import {
  FaStore,
  FaBoxes,
  FaSignInAlt,
  FaSignOutAlt,
  FaBook,
  FaClipboardList,
  FaShoppingBag,
  FaFileInvoice,
  FaCheckCircle,
  FaChartBar,
  FaUserCircle,
  FaCog,
} from "react-icons/fa";

const Dashboard = () => {
  const dashboardItems = [
    { title: "Stock", icon: <FaBoxes />, color: "primary" },
    { title: "Stock Receive", icon: <FaSignInAlt />, color: "success" },
    { title: "Stock Issue", icon: <FaSignOutAlt />, color: "danger" },
    { title: "Stock Ledger", icon: <FaBook />, color: "info" },
    { title: "Requisition", icon: <FaClipboardList />, color: "warning" },
    { title: "Purchase", icon: <FaShoppingBag />, color: "secondary" },
    { title: "Purchase Order", icon: <FaFileInvoice />, color: "dark" },
    { title: "Management Approval", icon: <FaCheckCircle />, color: "success" },
    { title: "Reports", icon: <FaChartBar />, color: "primary" },
    { title: "User Profile", icon: <FaUserCircle />, color: "info" },
    { title: "Settings", icon: <FaCog />, color: "secondary" },
  ];

  const handleClick = (title) => alert(`${title} clicked!`);

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="text-center mb-5 p-4 rounded shadow-sm bg-gradient bg-info text-white">
        <FaStore size={60} className="mb-2" />
        <h2 className="fw-bold">Store Management System</h2>
      </div>

      {/* Dashboard Cards */}
      <div className="row g-4">
        {dashboardItems.map((item, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-3">
            <div
              className={`card text-center text-${item.color} shadow-sm border-0 p-4`}
              style={{
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onClick={() => handleClick(item.title)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-8px) scale(1.05)";
                e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
              }}
            >
              <div className="display-5 mb-3">{item.icon}</div>
              <h6 className="fw-semibold">{item.title}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;

// import React from "react";
// import {
//   FaStore,
//   FaBoxes,
//   FaSignInAlt,
//   FaSignOutAlt,
//   FaBook,
//   FaClipboardList,
//   FaShoppingBag,
//   FaFileInvoice,
//   FaCheckCircle,
//   FaChartBar,
//   FaUserCircle,
//   FaCog,
// } from "react-icons/fa";

// const Dashboard = () => {
//   const dashboardItems = [
//     { title: "Stock", icon: <FaBoxes />, color: "primary" },
//     { title: "Stock Receive", icon: <FaSignInAlt />, color: "success" },
//     { title: "Stock Issue", icon: <FaSignOutAlt />, color: "danger" },
//     { title: "Stock Ledger", icon: <FaBook />, color: "info" },
//     { title: "Requisition", icon: <FaClipboardList />, color: "warning" },
//     { title: "Purchase", icon: <FaShoppingBag />, color: "secondary" },
//     { title: "Purchase Order", icon: <FaFileInvoice />, color: "dark" },
//     { title: "Management Approval", icon: <FaCheckCircle />, color: "success" },
//     { title: "Reports", icon: <FaChartBar />, color: "primary" },
//     { title: "User Profile", icon: <FaUserCircle />, color: "info" },
//     { title: "Settings", icon: <FaCog />, color: "secondary" },
//   ];

//   const handleClick = (title) => {
//     alert(`${title} clicked!`);
//   };

//   return (
//     <div className="container-fluid py-4">
//       <div className="text-center p-4 border rounded">
//         <FaStore size={50} className="text-primary mb-2" />
//         <h5>Store Management System</h5>
//       </div>
//       <div className="row g-4">
//         {dashboardItems.map((item, index) => (
//           <div key={index} className="col-6 col-md-4 col-lg-3">
//             <div
//               className={`card text-center p-4 shadow-sm dashboard-card text-${item.color}`}
//               style={{ cursor: "pointer" }}
//               onClick={() => handleClick(item.title)}
//             >
//               <div className="display-5 mb-3">{item.icon}</div>
//               <h6 className="fw-semibold">{item.title}</h6>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
