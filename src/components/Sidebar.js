import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaCog,
  FaFileInvoice,
  FaClipboardList,
  FaWarehouse,
  FaShoppingBag,
  FaCheckCircle,
  FaBoxOpen,
  FaFileAlt,
} from "react-icons/fa";
//import logo from "../assets/images/iwm.png";
import logo2 from "../assets/images/online-store.png";

import "./Sidebar.css";

const Sidebar = () => {
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const [isRequisitionOpen, setIsRequisitionOpen] = useState(false);
  const [isApprovalOpen, setIsApprovalOpen] = useState(false);
  const [isSettingOpen, setIsSettingOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isIssueOpen, setIsIssueOpen] = useState(false);
  const [isPurchaseOpen, setIsPurchaseOpen] = useState(false);

  const toggleProductMenu = () => {
    setIsProductOpen(!isProductOpen);
  };
  const toggleInventoryMenu = () => {
    setIsInventoryOpen(!isInventoryOpen);
  };
  const toggleRequisitionMenu = () => {
    setIsRequisitionOpen(!isRequisitionOpen);
  };

  const toggleApprovalMenu = () => {
    setIsApprovalOpen(!isApprovalOpen);
  };
  const toggleReportMenu = () => {
    setIsReportOpen(!isReportOpen);
  };
  const togglSettingMenu = () => {
    setIsSettingOpen(!isSettingOpen);
  };

  const toggleIssueMenu = () => {
    setIsIssueOpen(!isIssueOpen);
  };

  const togglePurchaseMenu = () => {
    setIsPurchaseOpen(!isPurchaseOpen);
  };

  return (
    <div className="sidebar text-white vh-100 p-3">
      {/* Logo Section */}
      <div className="text-center mb-4">
        <img
          src={logo2}
          alt="IWM Logo"
          className="img-fluid"
          style={{ maxHeight: "80px", maxWidth: "130px" }}
        />
      </div>

      {/* Navigation Links */}
      <ul className="nav flex-column">
        <li className="nav-item">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center ${
                isActive ? "active" : "text-white"
              }`
            }
          >
            <FaHome className="me-2" />
            Dashboard
          </NavLink>
        </li>
        {/* Inventory with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={toggleInventoryMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaWarehouse className="me-2" /> Inventory
            <span className="ms-auto">{isInventoryOpen ? "˄" : "˅"}</span>
          </button>

          {isInventoryOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/inventory/stock"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Stock
                </NavLink>
              </li>
              {/* <li className="nav-item">
                <NavLink
                  to="/inventory/reorderitem"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  ReorderItem
                </NavLink>
              </li> */}
            </ul>
          )}
        </li>
        {/* end inventory */}

        {/* Product with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={toggleProductMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaBoxOpen className="me-2" /> Product
            <span className="ms-auto">{isProductOpen ? "˄" : "˅"}</span>
          </button>

          {isProductOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/product/items"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Items
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/product/category"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Category
                </NavLink>
              </li>
            </ul>
          )}
        </li>
        {/* end product */}
        {/* Requisition with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={toggleRequisitionMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaClipboardList className="me-2" /> Reqquisition
            <span className="ms-auto">{isRequisitionOpen ? "˄" : "˅"}</span>
          </button>

          {isRequisitionOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/requisition/requisitionindex"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  RequisitionIndex
                </NavLink>
              </li>
              {/* <li className="nav-item">
                <NavLink
                  to="/requisition/requisitioncreate"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  CreateRequisition
                </NavLink>
              </li> */}
            </ul>
          )}
        </li>
        {/* end requisition */}

        {/* Other Sidebar Items */}

        {/* Issue with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={toggleIssueMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaFileInvoice className="me-2" /> Issue
            <span className="ms-auto">{isIssueOpen ? "˄" : "˅"}</span>
          </button>

          {isIssueOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/issue/issueindex"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Issue
                </NavLink>
              </li>
              {/* <li className="nav-item">
                <NavLink
                  to="/approval/requisitionapproval"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  RequisitionApproval
                </NavLink>
              </li> */}
            </ul>
          )}
        </li>
        {/* end issue */}
        {/* Purchase with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={togglePurchaseMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaShoppingBag className="me-2" /> Purchase
            <span className="ms-auto">{isPurchaseOpen ? "˄" : "˅"}</span>
          </button>

          {isPurchaseOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/purchase/purchaseindex"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Purchase
                </NavLink>
              </li>
              {/* <li className="nav-item">
                <NavLink
                  to="/approval/requisitionapproval"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  RequisitionApproval
                </NavLink>
              </li> */}
            </ul>
          )}
        </li>
        {/* end purchase */}

        {/* Approval with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={toggleApprovalMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaCheckCircle className="me-2" /> Approval
            <span className="ms-auto">{isApprovalOpen ? "˄" : "˅"}</span>
          </button>

          {isApprovalOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/approval/purchaseapproval"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  PurchaseApproval
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/approval/requisitionapproval"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  RequisitionApproval
                </NavLink>
              </li>
            </ul>
          )}
        </li>
        {/* end approval */}

        {/* Report with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={toggleReportMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaFileAlt className="me-2" /> Reports
            <span className="ms-auto">{isReportOpen ? "˄" : "˅"}</span>
          </button>

          {isReportOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/reports/inventory"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Inventory Report
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/reports/product"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Product Report
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/reports/requisition"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Requisition Report
                </NavLink>
              </li>
            </ul>
          )}
        </li>
        {/* end report */}
        {/* Settings with Dropdown */}
        <li className="nav-item">
          <button
            className="nav-link btn btn-link d-flex align-items-center w-100 text-start"
            onClick={togglSettingMenu}
            style={{ color: "white", textDecoration: "none" }}
          >
            <FaCog className="me-2" /> Settings
            <span className="ms-auto">{isSettingOpen ? "˄" : "˅"}</span>
          </button>

          {isSettingOpen && (
            <ul className="nav flex-column ms-3">
              <li className="nav-item">
                <NavLink
                  to="/settings/user"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  User Management
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/settings/role"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : "text-white"}`
                  }
                >
                  Role Management
                </NavLink>
              </li>
            </ul>
          )}
        </li>
        {/* end setting */}

        {/* <li className="nav-item">
          <NavLink
            to="/purchase/purchaseindex"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center ${
                isActive ? "active" : "text-white"
              }`
            }
          >
            <FaShoppingBag className="me-2" />
            Purchase
          </NavLink>
        </li> */}

        {/* end */}
      </ul>
    </div>
  );
};

export default Sidebar;
