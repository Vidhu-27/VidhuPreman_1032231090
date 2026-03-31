import { useState } from "react";

const formatDate = (value) => {
  if (!value) {
    return "Not available";
  }

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const createInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("") || "ST";

function ViewStudents({
  students,
  loading,
  deletingId,
  isRefreshing,
  selectedStudentId,
  onEdit,
  onDelete,
  onRefresh,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedQuery = searchTerm.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    const searchIndex = [
      student.name,
      student.email,
      student.course,
      student.college,
      student.bio,
      ...(student.skills || []),
    ]
      .join(" ")
      .toLowerCase();

    return searchIndex.includes(normalizedQuery);
  });

  return (
    <>
      <h2>View Students</h2>

      <div className="records-toolbar">
        <label className="search-shell">
          Search portfolios
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by name, email, course, college, or skill"
          />
        </label>

        <div className="records-meta">
          <button
            className="button-secondary"
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Reload"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="empty-shell">
          <p className="empty-state">Loading student portfolios...</p>
        </div>
      ) : students.length === 0 ? (
        <div className="empty-shell">
          <p className="empty-state">
            No student records found yet. Add one using the form to get started.
          </p>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="empty-shell">
          <p className="empty-state">
            No portfolios matched <strong>{searchTerm}</strong>. Try a broader
            search.
          </p>
        </div>
      ) : (
        <div className="student-grid">
          {filteredStudents.map((student) => (
            <article
              className={`student-card ${
                selectedStudentId === student._id ? "student-card-active" : ""
              }`}
              key={student._id}
            >
              <div className="student-card-top">
                <div className="student-avatar">{createInitials(student.name)}</div>
                <div>
                  <p className="card-kicker">Portfolio</p>
                  <h3>{student.name}</h3>
                  <p className="student-meta">
                    {student.course} at {student.college}
                  </p>
                </div>
              </div>

              <dl className="student-facts">
                <div>
                  <dt>Email</dt>
                  <dd>{student.email}</dd>
                </div>
                <div>
                  <dt>Updated</dt>
                  <dd>{formatDate(student.updatedAt)}</dd>
                </div>
              </dl>

              <p className="student-summary">
                {student.bio || "No bio added for this student yet."}
              </p>

              <div className="tag-list">
                {(student.skills || []).length > 0 ? (
                  student.skills.map((skill) => (
                    <span className="tag" key={`${student._id}-${skill}`}>
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="tag">No skills listed</span>
                )}
              </div>

              {student.github || student.linkedin ? (
                <div className="link-row">
                  {student.github && (
                    <a href={student.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                  {student.linkedin && (
                    <a href={student.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                  )}
                </div>
              ) : (
                <p className="student-meta">No public links have been added yet.</p>
              )}

              <div className="button-row">
                <button
                  className="button-secondary"
                  type="button"
                  onClick={() => onEdit(student)}
                >
                  Edit
                </button>
                <button
                  className="button-danger"
                  type="button"
                  disabled={deletingId === student._id}
                  onClick={() => onDelete(student._id)}
                >
                  {deletingId === student._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

export default ViewStudents;
