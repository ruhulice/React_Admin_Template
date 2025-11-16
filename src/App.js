// import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import NavbarComponent from "./pages/userprofile/NavbarComponent";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import RequisitionIndex from "./pages/requisition/RequisitionIndex";
import CreateRequisition from "./pages/requisition/CreateRequisition";
import Item from "./pages/product/Item";
import Category from "./pages/product/Category";
import CreateItem from "./pages/product/CreateItem";
import IssueIndex from "./pages/issue/IssueIndex";
import PurchaseIndex from "./pages/purchase/PurchaseIndex";
import RequisitionApproval from "./pages/approval/RequisitionApproval";
import PurchaseApproval from "./pages/approval/PurchaseApproval";
import Users from "./pages/settings/Users";
import Role from "./pages/settings/Role";
import InventoryReport from "./pages/reports/InventoryReport";
import ProductReport from "./pages/reports/ProductReport";
import RequisitionReport from "./pages/reports/RequisitionReport";
import Stock from "./pages/inventory/Stock";
import StockReceive from "./pages/inventory/StockReceive";
import StockIssue from "./pages/inventory/StockIssue";
import Signup from "./pages/userprofile/Signup";

function App() {
  // const [user, setUser] = useState(null);

  // const handleLogout = () => {
  //   setUser(null);
  // };
  return (
    <BrowserRouter>
      {/* <NavbarComponent user={user} onLogout={handleLogout} /> */}
      <AdminLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          {/* Inventory */}
          <Route path="/inventory/stock" element={<Stock />} />
          <Route path="/inventory/stockreceive" element={<StockReceive />} />
          <Route path="/inventory/stockissue" element={<StockIssue />} />
          {/* Product */}
          <Route path="/product/items" element={<Item />} />
          <Route path="/product/category" element={<Category />} />
          <Route path="/product/createproduct" element={<CreateItem />} />
          {/* Requisition */}
          <Route
            path="/requisition/requisitionindex"
            element={<RequisitionIndex />}
          />
          <Route
            path="/requisition/requisitioncreate"
            element={<CreateRequisition />}
          />
          {/* Issue */}
          <Route path="/issue/issueindex" element={<IssueIndex />} />
          {/* Purchase */}
          <Route path="/purchase/purchaseindex" element={<PurchaseIndex />} />
          {/* Approval */}
          <Route
            path="/approval/purchaseapproval"
            element={<PurchaseApproval />}
          />
          <Route
            path="/approval/requisitionapproval"
            element={<RequisitionApproval />}
          />
          {/* Reports */}
          <Route path="/reports/inventory" element={<InventoryReport />} />
          <Route path="/reports/product" element={<ProductReport />} />
          <Route path="/reports/requisition" element={<RequisitionReport />} />
          {/* User Profile */}
          <Route path="userprofile/signup" element={<Signup />} />
          {/* Settings */}
          <Route path="/settings/user" element={<Users />} />
          <Route path="/settings/role" element={<Role />} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
}

export default App;
