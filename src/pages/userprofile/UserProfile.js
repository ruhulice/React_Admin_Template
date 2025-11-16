import React from "react";
import { FaUser } from "react-icons/fa";

const UserProfile = ({ user }) => {
  return (
    <div className="card p-4 shadow-sm">
      <h3 className="mb-4">
        <FaUser /> User Profile
      </h3>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
    </div>
  );
};

export default UserProfile;
