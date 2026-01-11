import { useState } from "react";

export default function Step1({ next }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gender: "",
    role: "",
    primaryPhone: "",
    secondaryPhone: "",
    idType: "",
    picture: null,
    address: "",
    departments: "",
    ministry: "",
  });

  const [errors, setErrors] = useState({});

  const departments = [
    "Audio",
    "Ambience and Aesthetics",
    "Big Daddy's house",
    "Car Park",
    "Camp David",
    "Drama",
    "Evangelism",
    "Focused Group",
    "Follow up",
    "Greeter",
    "Information and Data Insight",
    "iFORUM",
    "Issachar Team",
    "Junior Church",
    "Media",
    "Missions",
    "Publicity",
    "Prayer",
    "Proctocol",
    "Pastorate",
    "Partnership",
    "River of life",
    "Sanitation",
    "Security",
    "Department of Integrated Communications",
    "Tech Team",
    "TSOM",
    "Treasury",
    "Transportation",
    "Ushering",
    "Visitation",
    "Warfare",
  ];

  const ministry = [
    "Evangelism and Mission",
    "Small Groups",
    "Worship and Communications",
    "Assimilation",
    "Fellowship",
    "HOD Academy",
    "Prayer",
    "Stewardship",
  ];

  const rolesWithDepartments = ["Worker", "HOD", "AssistantHOD"];

  const rolesWithMinistry = ["Pastor", "Director"];

  const validate = () => {
    let err = {};

    if (!form.firstName.trim()) err.firstName = "First Name is required";
    if (!form.lastName.trim()) err.lastName = "Last Name is required";
    if (!form.email.trim()) err.email = "Email is required";
    if (!form.gender) err.gender = "Gender is required";
    if (!form.role) err.role = "Role in church is required";
    if (!form.primaryPhone)
      err.primaryPhone = "Primary phone number is required";
    if (!form.address.trim()) err.address = "Address is required";
    if (rolesWithDepartments.includes(form.role) && !form.department) {
      err.department = "Department is required";
    }
    if (rolesWithMinistry.includes(form.role) && !form.department) {
      err.department = "Ministry is required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      next();
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, picture: e.target.files[0] });
  };

  return (
    <div className="mt-12">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Parent's Information</h2>
        <p className="text-sm text-red-600">All fields with * are required</p>
      </div>

      <div className="mb-4">
        <label className="block font-bold">Parent Full Name <span className="text-red-600">*</span></label>
        <div className="flex flex-row w-full gap-2">
          <div className="flex-1">
            <input
              type="text"
              name="firstName"
              className="w-full p-2 border rounded"
              placeholder="First Name"
              onChange={handleChange}
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName}</p>
            )}
          </div>
          <div className="flex-1">
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              className="w-full p-2 border rounded"
              onChange={handleChange}
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName}</p>
            )}
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="block font-bold">Email <span className="text-red-600">*</span></label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
          onChange={handleChange}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>

      {/* Gender */}
      <div className="mb-4">
        <label className="block font-bold">Gender <span className="text-red-600">*</span></label>
        <div className="flex gap-4 mt-1">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={handleChange}
            />
            Male
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={handleChange}
            />
            Female
          </label>
        </div>
        {errors.gender && (
          <p className="text-red-500 text-sm">{errors.gender}</p>
        )}
      </div>

      {/* Role in Church */}
      <div className="mb-4">
        <label className="block font-bold">Role in Church <span className="text-red-600">*</span></label>
        <select
          name="role"
          className="w-full p-2 border rounded"
          onChange={handleChange}
        >
          <option value="">Select role</option>
          <option value="Worker">Worker</option>
          <option value="Member">Member</option>
          <option value="Visitor">Visitor</option>
          <option value="AssistantHOD">Assistant HOD</option>
          <option value="Director">Director</option>
          <option value="Pastor">Pastor</option>
        </select>
        {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}
      </div>

      {rolesWithDepartments.includes(form.role) && (
        <div className="mb-4">
          <label className="block font-bold">Department In Church<span className="text-red-600">*</span></label>
          <select
            name="department"
            className="w-full p-2 border rounded"
            onChange={handleChange}
            value={form.department}
          >
            <option value="">Select department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="text-red-500 text-sm">{errors.department}</p>
          )}
        </div>
      )}

      {rolesWithMinistry.includes(form.role) && (
        <div className="mb-4">
          <label className="block font-bold">Ministry In Church <span className="text-red-600">*</span></label>
          <select
            name="ministry"
            className="w-full p-2 border rounded"
            onChange={handleChange}
            value={form.ministry}
          >
            <option value="">Select Ministry</option>
            {ministry.map((min) => (
              <option key={min} value={min}>
                {min}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="text-red-500 text-sm">{errors.department}</p>
          )}
        </div>
      )}

      {/* Primary Phone */}
      <div className="mb-4">
        <label className="block font-bold">Primary Phone Number <span className="text-red-600">*</span></label>
        <input
          type="tel"
          name="primaryPhone"
          className="w-full p-2 border rounded"
          placeholder="Primary Phone Number"
          onChange={handleChange}
        />
        {errors.primaryPhone && (
          <p className="text-red-500 text-sm">{errors.primaryPhone}</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block font-bold">Secondary Phone Number</label>
        <input
          type="tel"
          name="secondaryPhone"
          placeholder="Secondary Phone Number"
          className="w-full p-2 border rounded"
          onChange={handleChange}
        />
      </div>

      {/* Means of Identification */}
      <div className="mb-4">
        <label className="block font-bold">Means of Identification <span className="text-red-600">*</span></label>
        <select
          name="idType"
          className="w-full p-2 border rounded"
          onChange={handleChange}
          value={form.idType}
        >
          <option value="">Select</option>
          <option value="VotersCard">Voter's Card</option>
          <option value="NIN">NIN</option>
          <option value="DriversLicense">Driver's License</option>
        </select>
        {errors.role && <p className="text-red-500 text-sm">{errors.role}</p>}
      </div>

      {(form.idType === "DriversLicense" || form.idType === "NIN") && (
        <div className="mb-4">
          <label className="block font-bold">
            {form.idType === "DriversLicense"
              ? "Drivers License Number *"
              : "NIN Identification Number *"}
          </label>
          <input
            type="text"
            name="idNumber"
            className="w-full p-2 border rounded"
            placeholder={
              form.idType === "DriversLicense"
                ? "Enter Drivers License Number"
                : "Enter NIN"
            }
            onChange={handleChange}
          />
          {errors.idNumber && (
            <p className="text-red-500 text-sm">{errors.idNumber}</p>
          )}
        </div>
      )}

      {form.idType === "VotersCard" && (
        <div className="mb-4">
          <label className="block font-bold">Upload Voter's Card</label>
          <input
            type="file"
            name="votersCardFile"
            onChange={(e) =>
              setForm({ ...form, votersCardFile: e.target.files[0] })
            }
          />
        </div>
      )}

      {/* Upload Parent Picture */}
      <div className="mb-4">
        <label className="block font-bold mb-2">
          Upload Parent Picture (Clear Headshot)
        </label>

        <div
          className="w-full h-32 border-2 border-dashed border-gray-400 rounded flex items-center justify-center cursor-pointer hover:border-blue-500"
          onClick={() => document.getElementById("parentPic").click()}
        >
          {form.picturePreview ? (
            <img
              src={form.picturePreview}
              alt="Preview"
              className="w-full h-full object-cover rounded"
            />
          ) : (
            <span className="text-gray-400">
              Drag & Drop File, Choose Files to Upload
            </span>
          )}
        </div>

        <input
          type="file"
          id="parentPic"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              handleFileChange(e); // your existing handler
              setForm((prev) => ({
                ...prev,
                picturePreview: URL.createObjectURL(file),
              }));
            }
          }}
        />
        <p className="text-gray-400">A clear headshot Picture of Parent</p>
      </div>

      {/* Address */}
      <div className="mb-4">
        <label className="block font-bold">Address <span className="text-red-600">*</span></label>
        <input
          name="address"
          rows="3"
          placeholder="Address"
          className="w-full p-2 border rounded"
          onChange={handleChange}
        />
        {errors.address && (
          <p className="text-red-500 text-sm">{errors.address}</p>
        )}
      </div>

      {/* Next Button */}
      <button
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        onClick={handleSubmit}
      >
        Next
      </button>
    </div>
  );
}
