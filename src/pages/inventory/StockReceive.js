import React, { useEffect, useState } from "react";
import { FaPlusCircle, FaMinusCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";

const StockReceive = () => {
  const [subcategories, setSubcategory] = useState([]);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      receive_date: new Date().toISOString().split("T")[0],
      receive_by: "",
      receive_type: "",
      memo_no: "",
      challan_no: "",
      vendor_id: "",
      remarks: "",
      items: [
        {
          stockreceive_id: "",
          item_id: "",
          uom_id: "",
          quantity: "",
          unit_price: "",
        },
      ],
    },
  });

  // useFieldArray for dynamic rows
  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  // Fetch data from API
  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => setSubcategory(data.recipes))
      .catch((error) => console.error("error", error));
  }, []);

  // Handle form submission
  const onSubmit = (data) => {
    console.log("Form Submitted:", data);

    // Example: Simulate API call
    setTimeout(() => {
      alert("Form submitted successfully!");

      // Reset form back to default state
      reset({
        receive_date: new Date().toISOString().split("T")[0],
        receive_by: "",
        receive_type: "",
        memo_no: "",
        challan_no: "",
        vendor_id: "",
        remarks: "",
        items: [
          {
            stockreceive_id: "",
            item_id: "",
            uom_id: "",
            quantity: "",
            unit_price: "",
          },
        ],
      });
    }, 500);
  };

  const handleCancel = () => {
    navigate("/inventory/stock");
  };

  return (
    <fieldset className="border border-2 border-secondary p-3 rounded">
      <legend className="float-none w-auto px-2 text-secondary fw-bold">
        Stock Receive
      </legend>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Header Section */}
        <div className="card p-3 mb-3">
          <div className="row g-3 align-items-center">
            <div className="d-flex justify-content-between align-items-center">
              {/* Left side: Date */}
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="receive_date" className="col-form-label mb-0">
                  Date
                </label>
                <input
                  type="date"
                  id="receive_date"
                  className="form-control"
                  {...register("receive_date", {
                    required: "Date is required",
                  })}
                />
                {errors.date && (
                  <small className="text-danger">
                    {errors.receive_date.message}
                  </small>
                )}

                <div className="col-auto">
                  <label htmlFor="receive_type" className="col-form-label">
                    Receive Type
                  </label>
                </div>
                <div className="col-auto">
                  <select
                    className="form-select"
                    {...register("receive_type", {
                      required: "Receive Type is required",
                    })}
                  >
                    <option value="">Select Receive Type</option>
                    <option value="1">Purchase Order</option>
                    <option value="2">Local Purchase</option>
                  </select>
                  {errors.receive_type && (
                    <small className="text-danger">
                      {errors.receive_type.message}
                    </small>
                  )}
                </div>
              </div>
              {/* Right side: Buttons */}
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
            <div className="row g-3 align-items-center">
              <div className="col-auto">
                <label htmlFor="vendor_id" className="col-form-label">
                  Vendor
                </label>
              </div>
              <div className="col-auto">
                <select
                  className="form-select"
                  {...register("vendor_id", {
                    required: "Vendor is required",
                  })}
                >
                  <option value="">Select One</option>
                  {subcategories.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-auto">
                <label htmlFor="memo_no" className="col-form-label">
                  Meno No
                </label>
              </div>
              <div className="col-auto">
                <input
                  type="text"
                  className="form-control"
                  {...register("memo_no", { required: "Memo no is required" })}
                />
                {errors.memo_no && (
                  <small className="text-danger">
                    {errors.memo_no.message}
                  </small>
                )}
              </div>
              <div className="col-auto">
                <label htmlFor="challan_no" className="col-form-label">
                  Challan No
                </label>
              </div>
              <div className="col-auto">
                <input
                  type="text"
                  className="form-control"
                  {...register("challan_no", {
                    required: "Challan no is required",
                  })}
                />
                {errors.challan_no && (
                  <small className="text-danger">
                    {errors.challan_no.message}
                  </small>
                )}
              </div>
              <div className="col-auto">
                <label htmlFor="remarks" className="col-form-label">
                  remarks
                </label>
              </div>
              <div className="col-auto">
                <textarea
                  id="remarks"
                  className="form-control"
                  rows="2"
                  cols="50"
                  placeholder="Enter remarks"
                  {...register("remarks")}
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="card p-3">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5>Items List</h5>
            <button
              type="button"
              className="btn btn-sm btn-success"
              onClick={() =>
                append({
                  subcategory_id: "",
                  name: "",
                  uom_id: "",
                  reorder_level: "",
                })
              }
            >
              <FaPlusCircle className="me-2" />
              Add
            </button>
          </div>

          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((item, index) => (
                <tr key={item.id}>
                  <td>
                    <select
                      className="form-select"
                      {...register(`items.${index}.item_id`, {
                        required: "Item is required",
                      })}
                    >
                      <option value="">Select One</option>
                      {subcategories.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                    {errors.items?.[index]?.item_id && (
                      <small className="text-danger">
                        {errors.items[index].item_id.message}
                      </small>
                    )}
                  </td>

                  <td>
                    <input
                      type="number"
                      className="form-control"
                      {...register(`items.${index}.quantity`, {
                        required: "Quantity level is required",
                      })}
                    />
                    {errors.items?.[index]?.quantity && (
                      <small className="text-danger">
                        {errors.items[index].quantity.message}
                      </small>
                    )}
                  </td>
                  <td>
                    <input
                      type="number"
                      className="form-control"
                      {...register(`items.${index}.unit_price`)}
                    />
                    {errors.items?.[index]?.unit_price && (
                      <small className="text-danger">
                        {errors.items[index].unit_price.message}
                      </small>
                    )}
                  </td>

                  <td className="text-center">
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => remove(index)}
                    >
                      <FaMinusCircle className="me-2" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </form>
    </fieldset>
  );
};

export default StockReceive;
