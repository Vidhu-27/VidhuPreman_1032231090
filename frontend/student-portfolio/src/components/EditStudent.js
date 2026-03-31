import { useEffect, useState } from "react";

const API_URL = process.env.REACT_APP_API_URL || "";

const createFormState = (student) => ({
  name: student?.name || "",
  email: student?.email || "",
  course: student?.course || "",
  college: student?.college || "",
  skills: student?.skills?.join(", ") || "",
  bio: student?.bio || "",
  github: student?.github || "",
  linkedin: student?.linkedin || "",
});

const trimPayload = (payload) =>
  Object.fromEntries(
    Object.entries(payload).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : value,
    ])
  );

function EditStudent({ student, onStudentUpdated, onCancel, showError }) {
  const [formData, setFormData] = useState(createFormState(student));
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setFormData(createFormState(student));
  }, [student]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!student?._id) {
      return;
    }

    const payload = trimPayload(formData);

    if (!payload.name || !payload.email || !payload.course || !payload.college) {
      showError("Complete the required fields before updating the portfolio.");
      return;
    }

    setSubmitting(true);
    showError("");

    try {
      const response = await fetch(`${API_URL}/api/students/${student._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update student portfolio.");
      }

      onStudentUpdated(data);
    } catch (updateError) {
      showError(updateError.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!student) {
    return (
      <>
        <h2>Edit Student</h2>
        <div className="empty-shell">
          <p className="empty-state">
            Select a portfolio from the directory to load its editable details here.
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <h2>Edit Student</h2>
      <p className="helper-text">Editing {student.name}.</p>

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
            />
          </label>

          <label>
            Short Bio
            <textarea
              name="bio"
              rows="4"
              value={formData.bio}
              onChange={handleChange}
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
              />
            </label>

            <label>
              LinkedIn URL
              <input
                type="url"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="button-row">
            <button className="button-primary" type="submit">
              {submitting ? "Updating..." : "Update Portfolio"}
            </button>
            <button className="button-secondary" type="button" onClick={onCancel}>
              Clear Selection
            </button>
          </div>
        </fieldset>
      </form>

      <p className="form-footnote">Changes are applied immediately to the selected record.</p>
    </>
  );
}

export default EditStudent;
