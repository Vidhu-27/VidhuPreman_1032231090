import { useState } from "react";

const API_URL = process.env.REACT_APP_API_URL || "";

const initialForm = {
  name: "",
  email: "",
  course: "",
  college: "",
  skills: "",
  bio: "",
  github: "",
  linkedin: "",
};

const trimPayload = (payload) =>
  Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : value,
    ])
  );

function AddStudent({ onStudentAdded, showError }) {
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = trimPayload(formData);

    if (!payload.name || !payload.email || !payload.course || !payload.college) {
      showError("Complete the required fields before saving the portfolio.");
      return;
    }

    setSubmitting(true);
    showError("");

    try {
      const response = await fetch(`${API_URL}/api/students`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create student portfolio.");
      }

      onStudentAdded(data);
      setFormData(initialForm);
    } catch (submitError) {
      showError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <h2>Add Student</h2>
      <p className="helper-text">Add a new student record.</p>

      <form className="student-form" onSubmit={handleSubmit}>
        <fieldset className="form-fieldset" disabled={submitting}>
          <div className="form-split">
            <label>
              Student Name*
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter the full name"
                autoComplete="name"
                required
              />
            </label>

            <label>
              Email*
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Course*
              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="B.Tech CSE"
                required
              />
            </label>

            <label>
              College*
              <input
                type="text"
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="Enter the college name"
                required
              />
            </label>
          </div>

          <label>
            Skills
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="JavaScript, React, Node.js"
            />
          </label>

          <label>
            Short Bio
            <textarea
              name="bio"
              rows="4"
              value={formData.bio}
              onChange={handleChange}
              placeholder="Write a short professional summary"
            />
          </label>

          <div className="form-split">
            <label>
              GitHub URL
              <input
                type="url"
                name="github"
                value={formData.github}
                onChange={handleChange}
                placeholder="https://github.com/username"
              />
            </label>

            <label>
              LinkedIn URL
              <input
                type="url"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/username"
              />
            </label>
          </div>

          <div className="button-row">
            <button className="button-primary" type="submit">
              {submitting ? "Saving..." : "Save Portfolio"}
            </button>
          </div>
        </fieldset>
      </form>

      <p className="form-footnote">Fields marked with * are required.</p>
    </>
  );
}

export default AddStudent;
