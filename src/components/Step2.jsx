import { useState } from "react";

export default function Step2({ next, prev }) {
  const [numberOfChildren, setNumberOfChildren] = useState("");
  const [children, setChildren] = useState([]);
  const [errors, setErrors] = useState({});

  const ageGroups = [
    "0-2 years",
    "3-5 years",
    "6-8 years",
    "9-11 years",
    "12-14 years",
    "15-17 years",
  ];

  const relationships = [
    "Parent",
    "Guardian",
    "Uncle",
    "Aunt",
    "Grandparent",
    "Sibling",
    "Other",
  ];

  // Generate arrays for dropdowns
  const months = [
    { value: "01", label: "January" },
    { value: "02", label: "February" },
    { value: "03", label: "March" },
    { value: "04", label: "April" },
    { value: "05", label: "May" },
    { value: "06", label: "June" },
    { value: "07", label: "July" },
    { value: "08", label: "August" },
    { value: "09", label: "September" },
    { value: "10", label: "October" },
    { value: "11", label: "November" },
    { value: "12", label: "December" },
  ];

  const days = Array.from({ length: 31 }, (_, i) => {
    const day = (i + 1).toString().padStart(2, "0");
    return { value: day, label: day };
  });

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 18 }, (_, i) => {
    const year = currentYear - i;
    return { value: year.toString(), label: year.toString() };
  });

  const handleNumberOfChildrenChange = (e) => {
    const count = parseInt(e.target.value);
    setNumberOfChildren(e.target.value);

    if (count > 0) {
      // Initialize children array with empty objects
      const newChildren = Array.from({ length: count }, (_, index) => ({
        id: index,
        firstName: "",
        lastName: "",
        birthMonth: "",
        birthDay: "",
        birthYear: "",
        ageGroup: "",
        gender: "",
        picture: null,
        picturePreview: null,
        relationship: "",
      }));
      setChildren(newChildren);
    } else {
      setChildren([]);
    }
    setErrors({});
  };

  const handleChildChange = (index, field, value) => {
    const updatedChildren = [...children];
    updatedChildren[index] = {
      ...updatedChildren[index],
      [field]: value,
    };
    setChildren(updatedChildren);
  };

  const handleFileChange = (index, file) => {
    const updatedChildren = [...children];
    updatedChildren[index] = {
      ...updatedChildren[index],
      picture: file,
      picturePreview: file ? URL.createObjectURL(file) : null,
    };
    setChildren(updatedChildren);
  };

  const validate = () => {
    let err = {};

    if (!numberOfChildren) {
      err.numberOfChildren = "Please select the number of children";
      setErrors(err);
      return false;
    }

    children.forEach((child, index) => {
      if (!child.firstName.trim()) {
        err[`child${index}_firstName`] = "First Name is required";
      }
      if (!child.lastName.trim()) {
        err[`child${index}_lastName`] = "Last Name is required";
      }
      if (!child.birthMonth) {
        err[`child${index}_birthMonth`] = "Birth month is required";
      }
      if (!child.birthDay) {
        err[`child${index}_birthDay`] = "Birth day is required";
      }
      if (!child.birthYear) {
        err[`child${index}_birthYear`] = "Birth year is required";
      }
      if (!child.ageGroup) {
        err[`child${index}_ageGroup`] = "Age group is required";
      }
      if (!child.gender) {
        err[`child${index}_gender`] = "Gender is required";
      }
      if (!child.relationship) {
        err[`child${index}_relationship`] = "Relationship is required";
      }
    });

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      next();
    }
  };

  return (
    <div className="mt-12">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Child's Information</h2>
        <p className="text-sm text-red-600">All fields with * are required</p>
      </div>

      {/* Number of Children Dropdown */}
      <div className="mb-6">
        <label className="block font-bold mb-2">
          How Many Children? <span className="text-red-600">*</span>
        </label>
        <div className="relative">
          <select
            name="numberOfChildren"
            className="w-full p-3 border border-gray-300 rounded bg-white appearance-none pr-10"
            value={numberOfChildren}
            onChange={handleNumberOfChildrenChange}
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'12\' viewBox=\'0 0 12 12\'%3E%3Cpath fill=\'%23333\' d=\'M10.293 3.293L6 7.586 1.707 3.293A1 1 0 00.293 4.707l5 5a1 1 0 001.414 0l5-5a1 1 0 10-1.414-1.414z\'/%3E%3C/svg%3E")',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 0.75rem center',
              backgroundSize: '12px'
            }}
          >
            <option value="">1</option>
            {Array.from({ length: 4 }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          {numberOfChildren && (
            <button
              type="button"
              onClick={() => {
                setNumberOfChildren("");
                setChildren([]);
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
        {errors.numberOfChildren && (
          <p className="text-red-500 text-sm mt-1">{errors.numberOfChildren}</p>
        )}
      </div>

      {/* Dynamic Child Forms */}
      {children.map((child, index) => (
        <div
          key={child.id}
          className="mb-8 p-6 border-2 border-gray-200 rounded-lg"
        >
          <h3 className="text-lg font-bold mb-4">
            Child {index + 1} Information
          </h3>

          {/* Full Name */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Full Name of Child {index + 1}{" "}
              <span className="text-red-600">*</span>
            </label>
            <div className="flex flex-row w-full gap-2">
              <div className="flex-1">
                <input
                  type="text"
                  name={`child${index}_firstName`}
                  className="w-full p-3 border border-gray-300 rounded"
                  placeholder="First Name"
                  value={child.firstName}
                  onChange={(e) =>
                    handleChildChange(index, "firstName", e.target.value)
                  }
                />
                {errors[`child${index}_firstName`] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[`child${index}_firstName`]}
                  </p>
                )}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name={`child${index}_lastName`}
                  className="w-full p-3 border border-gray-300 rounded"
                  placeholder="Last Name"
                  value={child.lastName}
                  onChange={(e) =>
                    handleChildChange(index, "lastName", e.target.value)
                  }
                />
                {errors[`child${index}_lastName`] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[`child${index}_lastName`]}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Age of Child */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Age of Child {index + 1}{" "}
              <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-2">
              <div className="flex-1">
                <select
                  name={`child${index}_birthMonth`}
                  className="w-full p-3 border border-gray-300 rounded bg-white"
                  value={child.birthMonth}
                  onChange={(e) =>
                    handleChildChange(index, "birthMonth", e.target.value)
                  }
                >
                  <option value="">MM</option>
                  {months.map((month) => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </select>
                {errors[`child${index}_birthMonth`] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[`child${index}_birthMonth`]}
                  </p>
                )}
              </div>
              <div className="flex-1">
                <select
                  name={`child${index}_birthDay`}
                  className="w-full p-3 border border-gray-300 rounded bg-white"
                  value={child.birthDay}
                  onChange={(e) =>
                    handleChildChange(index, "birthDay", e.target.value)
                  }
                >
                  <option value="">DD</option>
                  {days.map((day) => (
                    <option key={day.value} value={day.value}>
                      {day.label}
                    </option>
                  ))}
                </select>
                {errors[`child${index}_birthDay`] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[`child${index}_birthDay`]}
                  </p>
                )}
              </div>
              <div className="flex-1">
                <select
                  name={`child${index}_birthYear`}
                  className="w-full p-3 border border-gray-300 rounded bg-white"
                  value={child.birthYear}
                  onChange={(e) =>
                    handleChildChange(index, "birthYear", e.target.value)
                  }
                >
                  <option value="">YYYY</option>
                  {years.map((year) => (
                    <option key={year.value} value={year.value}>
                      {year.label}
                    </option>
                  ))}
                </select>
                {errors[`child${index}_birthYear`] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[`child${index}_birthYear`]}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Age Group */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Age Group Child {index + 1}{" "}
              <span className="text-red-600">*</span>
            </label>
            <select
              name={`child${index}_ageGroup`}
              className="w-full p-3 border border-gray-300 rounded bg-white"
              value={child.ageGroup}
              onChange={(e) =>
                handleChildChange(index, "ageGroup", e.target.value)
              }
            >
              <option value="">Select age group</option>
              {ageGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
            {errors[`child${index}_ageGroup`] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[`child${index}_ageGroup`]}
              </p>
            )}
          </div>

          {/* Gender */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Gender of Child {index + 1}{" "}
              <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-4 mt-1">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`child${index}_gender`}
                  value="Male"
                  checked={child.gender === "Male"}
                  onChange={(e) =>
                    handleChildChange(index, "gender", e.target.value)
                  }
                />
                Male
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`child${index}_gender`}
                  value="Female"
                  checked={child.gender === "Female"}
                  onChange={(e) =>
                    handleChildChange(index, "gender", e.target.value)
                  }
                />
                Female
              </label>
            </div>
            {errors[`child${index}_gender`] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[`child${index}_gender`]}
              </p>
            )}
          </div>

          {/* Upload Picture */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Upload Picture of Child {index + 1}
            </label>
            <div
              className="w-full h-32 border-2 border-dashed border-gray-400 rounded flex items-center justify-center cursor-pointer hover:border-blue-500"
              onClick={() =>
                document.getElementById(`childPic${index}`).click()
              }
            >
              {child.picturePreview ? (
                <img
                  src={child.picturePreview}
                  alt="Preview"
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <span className="text-gray-400">
                  Drag & Drop Files, Choose Files to Upload
                </span>
              )}
            </div>
            <input
              type="file"
              id={`childPic${index}`}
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
              A clear headshot Picture of Child {index + 1}
            </p>
          </div>

          {/* Relationship */}
          <div className="mb-4">
            <label className="block font-bold mb-2">
              Relationship With Child {index + 1}{" "}
              <span className="text-red-600">*</span>
            </label>
            <select
              name={`child${index}_relationship`}
              className="w-full p-3 border border-gray-300 rounded bg-white"
              value={child.relationship}
              onChange={(e) =>
                handleChildChange(index, "relationship", e.target.value)
              }
            >
              <option value="">Select relationship</option>
              {relationships.map((rel) => (
                <option key={rel} value={rel}>
                  {rel}
                </option>
              ))}
            </select>
            {errors[`child${index}_relationship`] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[`child${index}_relationship`]}
              </p>
            )}
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <button
          className="px-6 py-2 bg-gray-300 rounded hover:bg-gray-400"
          onClick={prev}
        >
          Previous
        </button>

        <button
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={handleSubmit}
        >
          Next
        </button>
      </div>
    </div>
  );
}
