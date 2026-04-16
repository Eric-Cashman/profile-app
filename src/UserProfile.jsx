import { useState } from "react";

function UserProfile() {
  const [userProfile, setUserProfile] = useState({
    name: "Eric Cashman",
    email: "eric@email.com",
    address: {
      street: "123 Main St",
      city: "Seattle",
      country: "USA"
    }
  });

  const [inputs, setInputs] = useState({
    street: "",
    city: "",
    country: ""
  });

  const handleInputChange = (e) => {
    setInputs({
      ...inputs,
      [e.target.name]: e.target.value
    });
  };

  const updateAddress = () => {
    setUserProfile({
      ...userProfile, 
      address: {
        ...userProfile.address, 
        ...(inputs.street && { street: inputs.street }),
        ...(inputs.city && { city: inputs.city }),
        ...(inputs.country && { country: inputs.country })
      }
    });

    setInputs({ street: "", city: "", country: "" });
  };

  return (
    <div className="profile-container">
      <h1>User Profile</h1>

      {/* Input Fields */}
      <div className="profile-form">
        <h2>Update Address</h2>

        <div className="input-group">
          <label>Street:</label>
          <input
            type="text"
            name="street"
            value={inputs.street}
            onChange={handleInputChange}
            placeholder="Enter new street"
          />
        </div>

        <div className="input-group">
          <label>City:</label>
          <input
            type="text"
            name="city"
            value={inputs.city}
            onChange={handleInputChange}
            placeholder="Enter new city"
          />
        </div>

        <div className="input-group">
          <label>Country:</label>
          <input
            type="text"
            name="country"
            value={inputs.country}
            onChange={handleInputChange}
            placeholder="Enter new country"
          />
        </div>

        <button onClick={updateAddress}>Update Address</button>
      </div>

      {/* Display Current Profile */}
      <div className="profile-display">
        <h2>Current Profile</h2>
        <p><strong>Name:</strong> {userProfile.name}</p>
        <p><strong>Email:</strong> {userProfile.email}</p>
        <p><strong>Street:</strong> {userProfile.address.street}</p>
        <p><strong>City:</strong> {userProfile.address.city}</p>
        <p><strong>Country:</strong> {userProfile.address.country}</p>
      </div>
    </div>
  );
}

export default UserProfile;