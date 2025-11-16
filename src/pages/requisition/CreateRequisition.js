import React, { useEffect, useState } from "react";
import { FaPlusCircle, FaMinusCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";

const CreateRequisition = () => {
  const [subcategories, setSubcategory] = useState([]);
  const [uoms, setUom] = useState([]);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      requisitiondate: new Date().toISOString().split("T")[0],
      requisitionby: "",
      divisionid: "",
      projectno: "",
      requisitionsubject: "",
      requisitionpurpose: "",
      items: [
        {
          requisitionsid: "",
          itemid: "",
          uom_id: "",
          quantity: "",
          rate: "",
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

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => setUom(data.posts))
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
        requisitiondate: new Date().toISOString().split("T")[0],
        requisitionby: "",
        divisionid: "",
        projectno: "",
        requisitionsubject: "",
        requisitionpurpose: "",
        items: [
          {
            requisitionsid: "",
            itemid: "",
            uom_id: "",
            quantity: "",
            rate: "",
          },
        ],
      });
    }, 500);
  };

  const handleCancel = () => {
    navigate("/requisition/requisitionindex");
  };

  return (
    <fieldset className="border border-2 border-secondary p-3 rounded">
      <legend className="float-none w-auto px-2 text-secondary fw-bold">
        Create Requisition
      </legend>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Header Section */}
        <div className="card p-3 mb-3">
          <div className="row g-3 align-items-center">
            <div className="d-flex justify-content-between align-items-center">
              {/* Left side: Date */}
              <div className="d-flex align-items-center gap-2">
                <label
                  htmlFor="requisitiondate"
                  className="col-form-label mb-0"
                >
                  Date
                </label>
                <input
                  type="date"
                  id="requisitiondate"
                  className="form-control"
                  {...register("requisitiondate", {
                    required: "Date is required",
                  })}
                />
                {errors.date && (
                  <small className="text-danger">
                    {errors.receive_date.message}
                  </small>
                )}

                <div className="col-auto">
                  <label
                    htmlFor="requisitionsubject"
                    className="col-form-label"
                  >
                    Requisition Subject
                  </label>
                </div>
                <div className="col-auto">
                  <input
                    type="text"
                    className="form-control"
                    {...register("requisitionsubject", {
                      required: "Requisition subject is required",
                    })}
                  />
                  {errors.requisitionsubject && (
                    <small className="text-danger">
                      {errors.requisitionsubject.message}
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
                <label htmlFor="divisionid" className="col-form-label">
                  Division
                </label>
              </div>
              <div className="col-auto">
                <select
                  className="form-select"
                  {...register("divisionid", {
                    required: "Division is required",
                  })}
                >
                  <option value="">Select One</option>
                  {subcategories.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.name}
                    </option>
                  ))}
                </select>
                {errors.divisionid && (
                  <small className="text-danger">
                    {errors.divisionid.message}
                  </small>
                )}
              </div>
              <div className="col-auto">
                <label htmlFor="projectno" className="col-form-label">
                  Project No
                </label>
              </div>
              <div className="col-auto">
                <select
                  className="form-select"
                  {...register("projectno", {
                    required: "Projectno is required",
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
                <label htmlFor="requisitionpurpose" className="col-form-label">
                  Requisition Purpose
                </label>
              </div>
              <div className="col-auto">
                <textarea
                  id="requisitionpurpose"
                  className="form-control"
                  rows="2"
                  cols="50"
                  placeholder="Enter requisitionpurpose"
                  {...register("requisitionpurpose")}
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
                <th>Unit of Measure</th>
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
                  {/* <td>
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
                  </td>*/}
                  <td>
                    <select
                      className="form-select"
                      {...register(`uom_id.${index}.uom_id`, {
                        required: "Uom is required",
                      })}
                    >
                      <option value="">Select One</option>
                      {uoms.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                    {errors.uom_id?.[index]?.uom_id && (
                      <small className="text-danger">
                        {errors.uom_id[index].uom_id.message}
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

export default CreateRequisition;
