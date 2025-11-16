import React from "react";
import { FaTrash } from "react-icons/fa";

const CreatePurchase = () => {
  return (
    <form>
      <fieldset className="border border-2 border-secondary p-3 rounded">
        <legend className="float-none w-auto px-2 text-secondary fw-bold">
          Product Information
        </legend>

        <div className="row g-3 align-items-center">
          {/* Category Field */}
          <div className="col-auto">
            <label htmlFor="category" className="col-form-label">
              Category
            </label>
          </div>
          <div className="col-auto">
            <input
              type="text"
              id="category"
              className="form-control"
              placeholder="Enter category"
            />
          </div>

          {/* Name Field */}
          <div className="col-auto">
            <label htmlFor="name" className="col-form-label">
              Name
            </label>
          </div>
          <div className="col-auto">
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Enter name"
            />
          </div>
        </div>
      </fieldset>
    </form>
  );
};

export default CreatePurchase;
