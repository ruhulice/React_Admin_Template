import React, { useEffect, useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";

const CreateItem = () => {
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
      date: new Date().toISOString().split("T")[0],
      items: [
        {
          subcategory_id: "",
          name: "",
          uom_id: "",
          reorder_level: "",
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
        date: new Date().toISOString().split("T")[0],
        items: [
          {
            subcategory_id: "",
            name: "",
            uom_id: "",
            reorder_level: "",
          },
        ],
      });
    }, 500);
  };

  const handleCancel = () => {
    navigate("/product/items");
  };

  return (
    <fieldset className="border border-2 border-secondary p-3 rounded">
      <legend className="float-none w-auto px-2 text-secondary fw-bold">
        Item Entry
      </legend>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Header Section */}
        <div className="card p-3 mb-3">
          <div className="d-flex justify-content-between align-items-center">
            {/* Left side: Date */}
            <div className="d-flex align-items-center gap-2">
              <label htmlFor="date" className="col-form-label mb-0">
                Date
              </label>
              <input
                type="date"
                id="date"
                className="form-control"
                {...register("date", { required: "Date is required" })}
              />
              {errors.date && (
                <small className="text-danger">{errors.date.message}</small>
              )}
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
              <FaPlus className="me-2" />
              Add
            </button>
          </div>

          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Subcategory</th>
                <th>Name</th>
                <th>UOM</th>
                <th>Reorder Level</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((item, index) => (
                <tr key={item.id}>
                  <td>
                    <select
                      className="form-select"
                      {...register(`items.${index}.subcategory_id`, {
                        required: "Subcategory is required",
                      })}
                    >
                      <option value="">Select One</option>
                      {subcategories.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                    {errors.items?.[index]?.subcategory_id && (
                      <small className="text-danger">
                        {errors.items[index].subcategory_id.message}
                      </small>
                    )}
                  </td>

                  <td>
                    <input
                      type="text"
                      className="form-control"
                      {...register(`items.${index}.name`, {
                        required: "Name is required",
                      })}
                    />
                    {errors.items?.[index]?.name && (
                      <small className="text-danger">
                        {errors.items[index].name.message}
                      </small>
                    )}
                  </td>

                  <td>
                    <select
                      className="form-select"
                      {...register(`items.${index}.uom_id`, {
                        required: "UOM is required",
                      })}
                    >
                      <option value="">Select UOM</option>
                      <option value="1">Piece</option>
                      <option value="2">Kg</option>
                      <option value="3">Meter</option>
                      <option value="4">Litre</option>
                      <option value="5">Box</option>
                    </select>
                    {errors.items?.[index]?.uom_id && (
                      <small className="text-danger">
                        {errors.items[index].uom_id.message}
                      </small>
                    )}
                  </td>

                  <td>
                    <input
                      type="number"
                      className="form-control"
                      {...register(`items.${index}.reorder_level`, {
                        required: "Reorder level is required",
                      })}
                    />
                    {errors.items?.[index]?.reorder_level && (
                      <small className="text-danger">
                        {errors.items[index].reorder_level.message}
                      </small>
                    )}
                  </td>

                  <td className="text-center">
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => remove(index)}
                    >
                      <FaTimes />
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

export default CreateItem;
