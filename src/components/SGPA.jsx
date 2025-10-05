import React, { useState } from "react";

function calculateMedian(numbers) {
  if (numbers.length === 0) return null;
  const sorted = [...numbers].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 !== 0) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

const SGPAWithForm = () => {
  // Form state
  const [formData, setFormData] = useState({
    collegeName: "",
    collegeAddress: "",
    collegePhone: "",
    collegeEmail: "",
    yourName: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // SGPA state
  const [subjects, setSubjects] = useState([{ credit: "", grade: "" }]);
  const [sgpa, setSgpa] = useState(null);
  const [error, setError] = useState("");

  // Extra options
  const [showMin, setShowMin] = useState(false);
  const [showMax, setShowMax] = useState(false);
  const [showMedian, setShowMedian] = useState(false);

  // Handle form inputs
  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Validate form
  const validateForm = () => {
    const errors = {};
    if (!formData.collegeName.trim()) errors.collegeName = "College Name is required";
    if (!formData.collegeAddress.trim()) errors.collegeAddress = "College Address is required";

    // Phone number simple validation (digits, length 7-15)
    const phoneRegex = /^[0-9]{7,15}$/;
    if (!phoneRegex.test(formData.collegePhone.trim()))
      errors.collegePhone = "Enter a valid phone number (7-15 digits)";

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.collegeEmail.trim()))
      errors.collegeEmail = "Enter a valid email address";

    if (!formData.yourName.trim()) errors.yourName = "Your Name is required";

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setFormSubmitted(true);
    }
  };

  // SGPA input handlers
  const handleInputChange = (index, field, value) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  const addSubject = () => {
    setSubjects([...subjects, { credit: "", grade: "" }]);
  };

  const removeSubject = (index) => {
    const newSubjects = subjects.filter((_, i) => i !== index);
    setSubjects(newSubjects);
  };

  const calculateSGPA = () => {
    setError("");
    let totalCredits = 0;
    let totalPoints = 0;
    const gradePoints = [];

    for (const { credit, grade } of subjects) {
      const c = parseFloat(credit);
      const g = parseFloat(grade);

      if (isNaN(c) || isNaN(g) || c <= 0 || g < 0 || g > 10) {
        setError(
          "Please enter valid positive numbers for credits and grades (0-10 for grades)."
        );
        setSgpa(null);
        return;
      }

      totalCredits += c;
      totalPoints += c * g;
      gradePoints.push(g);
    }

    if (totalCredits === 0) {
      setError("Total credits cannot be zero.");
      setSgpa(null);
      return;
    }

    const calculatedSgpa = totalPoints / totalCredits;
    setSgpa(calculatedSgpa.toFixed(2));

    // Store gradePoints for min/max/median if needed
    return gradePoints;
  };

  // Handle calculate click and update extra stats
  const handleCalculateClick = () => {
    const gradePoints = calculateSGPA();
    if (gradePoints) {
      setMinGrade(Math.min(...gradePoints));
      setMaxGrade(Math.max(...gradePoints));
      setMedianGrade(calculateMedian(gradePoints));
    } else {
      setMinGrade(null);
      setMaxGrade(null);
      setMedianGrade(null);
    }
  };

  // Extra stats state
  const [minGrade, setMinGrade] = useState(null);
  const [maxGrade, setMaxGrade] = useState(null);
  const [medianGrade, setMedianGrade] = useState(null);

  if (!formSubmitted) {
    // Show the form first
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg font-sans">
        <h2 className="text-2xl font-bold mb-6 text-center text-indigo-700">Student & College Info</h2>
        <form onSubmit={handleFormSubmit} noValidate>
          <div className="mb-4">
            <label className="block mb-1 font-semibold" htmlFor="collegeName">
              College Name *
            </label>
            <input
              id="collegeName"
              type="text"
              value={formData.collegeName}
              onChange={(e) => handleFormChange("collegeName", e.target.value)}
              className={`w-full px-3 py-2 border rounded ${
                formErrors.collegeName ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            />
            {formErrors.collegeName && (
              <p className="text-red-600 mt-1">{formErrors.collegeName}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-semibold" htmlFor="collegeAddress">
              College Address *
            </label>
            <textarea
              id="collegeAddress"
              value={formData.collegeAddress}
              onChange={(e) => handleFormChange("collegeAddress", e.target.value)}
              className={`w-full px-3 py-2 border rounded ${
                formErrors.collegeAddress ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              rows={3}
            />
            {formErrors.collegeAddress && (
              <p className="text-red-600 mt-1">{formErrors.collegeAddress}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-semibold" htmlFor="collegePhone">
              College Phone Number * (7-15 digits)
            </label>
            <input
              id="collegePhone"
              type="tel"
              value={formData.collegePhone}
              onChange={(e) => handleFormChange("collegePhone", e.target.value)}
              className={`w-full px-3 py-2 border rounded ${
                formErrors.collegePhone ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              placeholder="e.g. 1234567890"
            />
            {formErrors.collegePhone && (
              <p className="text-red-600 mt-1">{formErrors.collegePhone}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-semibold" htmlFor="collegeEmail">
              College Email ID *
            </label>
            <input
              id="collegeEmail"
              type="email"
              value={formData.collegeEmail}
              onChange={(e) => handleFormChange("collegeEmail", e.target.value)}
              className={`w-full px-3 py-2 border rounded ${
                formErrors.collegeEmail ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              placeholder="e.g. college@example.com"
            />
            {formErrors.collegeEmail && (
              <p className="text-red-600 mt-1">{formErrors.collegeEmail}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block mb-1 font-semibold" htmlFor="yourName">
              Your Name *
            </label>
            <input
              id="yourName"
              type="text"
              value={formData.yourName}
              onChange={(e) => handleFormChange("yourName", e.target.value)}
              className={`w-full px-3 py-2 border rounded ${
                formErrors.yourName ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
            />
            {formErrors.yourName && (
              <p className="text-red-600 mt-1">{formErrors.yourName}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
          >
            Proceed to SGPA Calculator
          </button>
        </form>
      </div>
    );
  }

  // Else show SGPA calculator + extra options
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg font-sans">
      <h2 className="text-2xl font-bold mb-6 text-center text-indigo-700">
        SGPA Calculator
      </h2>

      <p className="mb-4 text-gray-700 font-semibold">
        Student: <span className="font-normal">{formData.yourName}</span>
      </p>
      <p className="mb-6 text-gray-700 font-semibold">
        College: <span className="font-normal">{formData.collegeName}</span>
      </p>

      {subjects.map((subject, index) => (
        <div
          key={index}
          className="flex flex-col sm:flex-row sm:items-center mb-4 p-4 border border-gray-300 rounded-md"
        >
          <label className="flex flex-col sm:flex-row sm:items-center sm:mr-4 mb-2 sm:mb-0">
            <span className="mr-2 font-medium text-gray-700">Credits:</span>
            <input
              type="number"
              min="0"
              step="0.1"
              value={subject.credit}
              onChange={(e) => handleInputChange(index, "credit", e.target.value)}
              className="border border-gray-300 rounded px-3 py-1 w-20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g. 3"
            />
          </label>

          <label className="flex flex-col sm:flex-row sm:items-center sm:mr-4">
            <span className="mr-2 font-medium text-gray-700">Grade Point (0-10):</span>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={subject.grade}
              onChange={(e) => handleInputChange(index, "grade", e.target.value)}
              className="border border-gray-300 rounded px-3 py-1 w-20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="e.g. 8.5"
            />
          </label>

          {subjects.length > 1 && (
            <button
              onClick={() => removeSubject(index)}
              className="ml-auto mt-2 sm:mt-0 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              title="Remove this subject"
            >
              Remove
            </button>
          )}
        </div>
      ))}

      <button
        onClick={addSubject}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded mb-6"
      >
        Add Subject
      </button>

      <button
        onClick={handleCalculateClick}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
      >
        Calculate SGPA
      </button>

      {error && (
        <p className="mt-4 text-red-600 font-semibold text-center">{error}</p>
      )}

      {sgpa !== null && !error && (
        <div className="mt-6 text-center">
          <p className="text-xl font-bold text-indigo-800">
            Your SGPA is: <span className="text-green-700">{sgpa}</span>
          </p>

          <div className="mt-4 space-y-2 text-left max-w-xs mx-auto">
            <label className="inline-flex items-center space-x-2">
              <input
                type="checkbox"
                checked={showMin}
                onChange={() => setShowMin((v) => !v)}
                className="form-checkbox"
              />
              <span>Show Minimum Grade</span>
            </label>

            <label className="inline-flex items-center space-x-2">
              <input
                type="checkbox"
                checked={showMax}
                onChange={() => setShowMax((v) => !v)}
                className="form-checkbox"
              />
              <span>Show Maximum Grade</span>
            </label>

            <label className="inline-flex items-center space-x-2">
              <input
                type="checkbox"
                checked={showMedian}
                onChange={() => setShowMedian((v) => !v)}
                className="form-checkbox"
              />
              <span>Show Median Grade</span>
            </label>
          </div>

          <div className="mt-4 space-y-1 text-lg font-medium text-gray-800">
            {showMin && minGrade !== null && (
              <p>Minimum Grade: <span className="font-bold">{minGrade.toFixed(2)}</span></p>
            )}
            {showMax && maxGrade !== null && (
              <p>Maximum Grade: <span className="font-bold">{maxGrade.toFixed(2)}</span></p>
            )}
            {showMedian && medianGrade !== null && (
              <p>Median Grade: <span className="font-bold">{medianGrade.toFixed(2)}</span></p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SGPAWithForm;
