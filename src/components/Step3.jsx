import { useState } from "react";

export default function Step3({ prev }) {
  const [numberOfCareGivers, setNumberOfCareGivers] = useState("");
  const [careGivers, setCareGivers] = useState([]);
  const [errors, setErrors] = useState({});

  const rolesInChurch = [
    "Worker",
    "Member",
    "Visitor",
    "Assistant HOD",
    "HOD",
    "Director",
    "Pastor",
  ];

  const handleNumberOfCareGiversChange = (e) => {
    const count = parseInt(e.target.value);
    setNumberOfCareGivers(e.target.value);

    if (count > 0) {
      // Initialize care givers array with empty objects
      const newCareGivers = Array.from({ length: count }, (_, index) => ({
        id: index,
        firstName: "",
        lastName: "",
        email: "",
        gender: "",
        role: "",
        primaryPhone: "",
        secondaryPhone: "",
        picture: null,
        picturePreview: null,
        singleLineText: "",
      }));
      setCareGivers(newCareGivers);
    } else {
      setCareGivers([]);
    }
    setErrors({});
  };

  const handleCareGiverChange = (index, field, value) => {
    const updatedCareGivers = [...careGivers];
    updatedCareGivers[index] = {
      ...updatedCareGivers[index],
      [field]: value,
    };
    setCareGivers(updatedCareGivers);
  };

  const handleFileChange = (index, file) => {
    const updatedCareGivers = [...careGivers];
    updatedCareGivers[index] = {
      ...updatedCareGivers[index],
      picture: file,
      picturePreview: file ? URL.createObjectURL(file) : null,
    };
    setCareGivers(updatedCareGivers);
  };

  const validate = () => {
    let err = {};

    if (!numberOfCareGivers) {
      err.numberOfCareGivers = "Please select the number of care givers";
      setErrors(err);
      return false;
    }

    careGivers.forEach((cg, index) => {
      if (!cg.firstName.trim()) {
        err[`cg${index}_firstName`] = "First Name is required";
      }
      if (!cg.lastName.trim()) {
        err[`cg${index}_lastName`] = "Last Name is required";
      }
      if (!cg.email.trim()) {
        err[`cg${index}_email`] = "Email is required";
      }
      if (!cg.gender) {
        err[`cg${index}_gender`] = "Gender is required";
      }
      if (!cg.role) {
        err[`cg${index}_role`] = "Role in church is required";
      }
      if (!cg.primaryPhone) {
        err[`cg${index}_primaryPhone`] = "Primary phone number is required";
      }
    });

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      // Submit the form
      alert("Form submitted successfully!");
      // Here you would typically send the data to a server
    }
  };

  const handleSaveForLater = () => {
    // Save the current state for later
    alert("Progress saved! You can complete this later.");
    // Here you would typically save to localStorage or server
  };

  const getOrdinal = (n) => {
    const ordinals = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth"];
    return ordinals[n] || `${n + 1}th`;
  };

  return (
    <div className="mt-12">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Care Giver</h2>
        <p className="text-sm text-red-600">All fields with * are required</p>
      </div>

      {/* Number of Care Givers Dropdown */}
      <div className="mb-6">
        <label className="block font-bold mb-2">
          How many other people would you Love to Help bring or get your child when you are not around?{" "}
          <span className="text-red-600">*</span>
        </label>
        <div className="relative">
          <select
            name="numberOfCareGivers"
            className="w-full p-3 border border-gray-300 rounded bg-white appearance-none pr-10"
            value={numberOfCareGivers}
            onChange={handleNumberOfCareGiversChange}
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'%3E%3Cpath fill=\'%23333\' d=\'M10.293 3.293L6 7.586 1.707 3.293A1 1 0 00.293 4.707l5 5a1 1 0 001.414 0l5-5a1 1 0 10-1.414-1.414z\'/%3E%3C/svg%3E")',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 0.75rem center',
              backgroundSize: '12px'
            }}
          >
            <option value="" disabled>1</option>
            {Array.from({ length: 2 }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          {numberOfCareGivers && (
            <button
              type="button"
              onClick={() => {
                setNumberOfCareGivers("");
                setCareGivers([]);
                setErrors({});
              }}
              className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Clear selection"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          )}
        </div>
        {errors.numberOfCareGivers && (
          <p className="text-red-500 text-sm mt-1">{errors.numberOfCareGivers}</p>
        )}
      </div>

      {/* Dynamic Care Giver Forms */}
      {careGivers.map((cg, index) => (
        <div
          key={cg.id}
          className="mb-8 p-6 border-2 border-gray-200 rounded-lg"
        >
          <h3 className="text-lg font-bold mb-4">
            {getOrdinal(index)} Care Giver
          </h3>

          {/* Full Name */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              {getOrdinal(index)} Care Giver{" "}
              <span className="text-red-600">*</span>
            </label>
            <div className="flex flex-row w-full gap-2">
              <div className="flex-1">
                <input
                  type="text"
                  name={`cg${index}_firstName`}
                  className="w-full p-3 border border-gray-300 rounded"
                  placeholder="First Name"
                  value={cg.firstName}
                  onChange={(e) =>
                    handleCareGiverChange(index, "firstName", e.target.value)
                  }
                />
                {errors[`cg${index}_firstName`] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[`cg${index}_firstName`]}
                  </p>
                )}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name={`cg${index}_lastName`}
                  className="w-full p-3 border border-gray-300 rounded"
                  placeholder="Last Name"
                  value={cg.lastName}
                  onChange={(e) =>
                    handleCareGiverChange(index, "lastName", e.target.value)
                  }
                />
                {errors[`cg${index}_lastName`] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[`cg${index}_lastName`]}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Email of {getOrdinal(index)} CG{" "}
              <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              name={`cg${index}_email`}
              className="w-full p-3 border border-gray-300 rounded"
              placeholder="Email"
              value={cg.email}
              onChange={(e) =>
                handleCareGiverChange(index, "email", e.target.value)
              }
            />
            {errors[`cg${index}_email`] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[`cg${index}_email`]}
              </p>
            )}
          </div>

          {/* Gender */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Gender of {getOrdinal(index)} CG{" "}
              <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-4 mt-1">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name={`cg${index}_gender`}
                  value="Female"
                  checked={cg.gender === "Female"}
                  onChange={(e) =>
                    handleCareGiverChange(index, "gender", e.target.checked ? "Female" : "")
                  }
                />
                Female
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name={`cg${index}_gender`}
                  value="Male"
                  checked={cg.gender === "Male"}
                  onChange={(e) =>
                    handleCareGiverChange(index, "gender", e.target.checked ? "Male" : "")
                  }
                />
                Male
              </label>
            </div>
            {errors[`cg${index}_gender`] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[`cg${index}_gender`]}
              </p>
            )}
          </div>

          {/* Role in Church */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              {getOrdinal(index)} CG Role In Church{" "}
              <span className="text-red-600">*</span>
            </label>
            <select
              name={`cg${index}_role`}
              className="w-full p-3 border border-gray-300 rounded bg-white"
              value={cg.role}
              onChange={(e) =>
                handleCareGiverChange(index, "role", e.target.value)
              }
            >
              <option value="">Select role</option>
              {rolesInChurch.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            {errors[`cg${index}_role`] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[`cg${index}_role`]}
              </p>
            )}
          </div>

          {/* Primary Phone */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Primary Phone Number ({getOrdinal(index)} CG){" "}
              <span className="text-red-600">*</span>
            </label>
            <input
              type="tel"
              name={`cg${index}_primaryPhone`}
              className="w-full p-3 border border-gray-300 rounded"
              placeholder="Primary Phone Number"
              value={cg.primaryPhone}
              onChange={(e) =>
                handleCareGiverChange(index, "primaryPhone", e.target.value)
              }
            />
            {errors[`cg${index}_primaryPhone`] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[`cg${index}_primaryPhone`]}
              </p>
            )}
          </div>

          {/* Secondary Phone */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Secondary Phone Number ({getOrdinal(index)} CG)
            </label>
            <input
              type="tel"
              name={`cg${index}_secondaryPhone`}
              className="w-full p-3 border border-gray-300 rounded"
              placeholder="Primary Phone Number"
              value={cg.secondaryPhone}
              onChange={(e) =>
                handleCareGiverChange(index, "secondaryPhone", e.target.value)
              }
            />
          </div>

          {/* Upload Picture */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Upload {getOrdinal(index)} CG Picture (A clear headshot Picture of CG)
            </label>
            <div
              className="w-full h-32 border-2 border-dashed border-gray-400 rounded flex items-center justify-center cursor-pointer hover:border-blue-500"
              onClick={() =>
                document.getElementById(`cgPic${index}`).click()
              }
            >
              {cg.picturePreview ? (
                <img
                  src={cg.picturePreview}
                  alt="Preview"
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <div className="text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 mx-auto text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p className="text-gray-400 mt-2">
                    Drag & Drop Files,{" "}
                    <span className="text-blue-600 underline">
                      Choose Files to Upload
                    </span>
                  </p>
                </div>
              )}
            </div>
            <input
              type="file"
              id={`cgPic${index}`}
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  handleFileChange(index, file);
                }
              }}
            />
            <p className="text-gray-400 text-sm mt-1">
              A clear headshot Picture of {getOrdinal(index)} CG
            </p>
          </div>

          {/* Single Line Text */}
          <div className="mb-4">
            <label className="block font-bold mb-2">Single Line Text</label>
            <input
              type="text"
              name={`cg${index}_singleLineText`}
              className="w-full p-3 border border-gray-300 rounded"
              placeholder=""
              value={cg.singleLineText}
              onChange={(e) =>
                handleCareGiverChange(index, "singleLineText", e.target.value)
              }
            />
          </div>
        </div>
      ))}

      {/* Action Buttons */}
      <div className="flex justify-between mt-6">
        <button
          className="px-6 py-2 bg-gray-300 rounded hover:bg-gray-400"
          onClick={prev}
        >
          Previous
        </button>

        <div className="flex gap-4">
          <button
            className="px-6 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50"
            onClick={handleSaveForLater}
          >
            Save and Complete Later
          </button>
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
