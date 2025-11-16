import React, { useEffect, useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const RequisitionIndex = () => {
  const [items, setItem] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const usersPerPage = 15;

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=200")
      .then((res) => res.json())
      .then((data) => setItem(data.products))
      .catch((error) => console.error("Product fetch error", error));
  }, []);

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * usersPerPage;
  const indexOfFirstItem = indexOfLastItem - usersPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(filteredItems.length / usersPerPage);

  const goToPage = (page) => {
    if (page < 1) page = 1;
    else if (page > totalPages) page = totalPages;
    setCurrentPage(page);
  };

  // const handleAddStock = () => {
  //   navigate("/inventory/stockreceive");
  // };
  const handleCreateRequisition = () => {
    navigate("/requisition/requisitioncreate");
  };

  return (
    <>
      <h2 className="text-center">Requisition List</h2>

      <div className="d-flex align-items-center justify-content-between pb-2">
        <input
          type="text"
          placeholder="Search by title or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px",
            width: "350px",
            marginRight: "10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <span className="d-flex gap-3">
          {/* <button className="btn btn-primary btn-sm" onClick={handleAddStock}>
            <FaPlusCircle className="me-2" />
            Add Stock
          </button> */}
          <button
            className="btn btn-success  btn-sm"
            onClick={handleCreateRequisition}
          >
            <FaPlusCircle className="me-2" />
            Create Requisition
          </button>
        </span>
      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>SKU</th>
            <th>Title</th>
            <th>Rate</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Barcode</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.length > 0 ? (
            currentItems.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.category}</td>
                <td>{item.sku}</td>
                <td>{item.title}</td>
                <td>{item.rating}</td>
                <td>{item.price}</td>
                <td>{item.stock}</td>
                <td>{item.meta.barcode}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                {searchTerm ? "No items found." : "Loading items..."}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination |< < > >| */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={() => goToPage(1)}
          disabled={currentPage === 1}
          style={paginationButtonStyle(currentPage === 1)}
        >
          |&lt;
        </button>
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          style={paginationButtonStyle(currentPage === 1)}
        >
          &lt;
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={paginationButtonStyle(currentPage === totalPages)}
        >
          &gt;
        </button>
        <button
          onClick={() => goToPage(totalPages)}
          disabled={currentPage === totalPages}
          style={paginationButtonStyle(currentPage === totalPages)}
        >
          &gt;|
        </button>
      </div>
    </>
  );
};

// Common style for pagination buttons
const paginationButtonStyle = (disabled) => ({
  margin: "0 5px",
  padding: "5px 12px",
  borderRadius: "4px",
  border: "none",
  cursor: disabled ? "not-allowed" : "pointer",
  backgroundColor: disabled ? "#ccc" : "#007bff",
  color: "white",
});

export default RequisitionIndex;
