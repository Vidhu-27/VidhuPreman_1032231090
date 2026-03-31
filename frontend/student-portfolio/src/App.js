import { useEffect, useState } from "react";
import AddStudent from "./components/AddStudent";
import EditStudent from "./components/EditStudent";
import ViewStudents from "./components/ViewStudents";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL || "";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const clearAlerts = () => {
    setError("");
    setStatusMessage("");
  };

  const showError = (message) => {
    setStatusMessage("");
    setError(message);
  };

  const showSuccess = (message) => {
    setError("");
    setStatusMessage(message);
  };

  const fetchStudents = async ({ showLoader = true, showStatus = false } = {}) => {
    if (showLoader) {
      setLoading(true);
    } else {
      setIsRefreshing(true);
    }

    setError("");

    try {
      const response = await fetch(`${API_URL}/api/students`);

      if (!response.ok) {
        throw new Error("Failed to load student portfolios.");
      }

      const data = await response.json();
      setStudents(data);

      if (showStatus) {
        showSuccess("Portfolio directory refreshed.");
      }
    } catch (fetchError) {
      showError(fetchError.message);
    } finally {
      if (showLoader) {
        setLoading(false);
      } else {
        setIsRefreshing(false);
      }
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (!error && !statusMessage) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      clearAlerts();
    }, 4500);

    return () => window.clearTimeout(timeoutId);
  }, [error, statusMessage]);

  const handleStudentAdded = (student) => {
    setStudents((currentStudents) => [student, ...currentStudents]);
    showSuccess(`Portfolio added for ${student.name}.`);
  };

  const handleStudentUpdated = (updatedStudent) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student._id === updatedStudent._id ? updatedStudent : student
      )
    );
    setSelectedStudent(null);
    showSuccess(`Portfolio updated for ${updatedStudent.name}.`);
  };

  const handleDelete = async (studentId) => {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this student portfolio?"
    );

    if (!shouldDelete) {
      return;
    }

    clearAlerts();
    setDeletingId(studentId);

    try {
      const response = await fetch(`${API_URL}/api/students/${studentId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete student portfolio.");
      }

      setStudents((currentStudents) =>
        currentStudents.filter((student) => student._id !== studentId)
      );
      setSelectedStudent((currentSelectedStudent) =>
        currentSelectedStudent?._id === studentId ? null : currentSelectedStudent
      );
      showSuccess("Student portfolio deleted successfully.");
    } catch (deleteError) {
      showError(deleteError.message);
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="app-shell">
      <header className="hero-section">
        <div className="hero-copy-block">
          <p className="eyebrow">Student Portfolio Dashboard</p>
          <h1>Student Portfolio</h1>
        </div>

        <div className="hero-actions">
          <button
            className="button-secondary"
            type="button"
            onClick={() => fetchStudents({ showLoader: false, showStatus: true })}
            disabled={isRefreshing}
          >
            {isRefreshing ? "Refreshing..." : "Refresh Records"}
          </button>
        </div>
      </header>

      {(statusMessage || error) && (
        <div className={`status-banner ${error ? "status-error" : "status-success"}`}>
          <span>{error || statusMessage}</span>
          <button className="status-dismiss" type="button" onClick={clearAlerts}>
            Dismiss
          </button>
        </div>
      )}

      <main className="dashboard-grid">
        <section className="panel">
          <AddStudent onStudentAdded={handleStudentAdded} showError={showError} />
        </section>

        <section className="panel">
          <EditStudent
            student={selectedStudent}
            onStudentUpdated={handleStudentUpdated}
            onCancel={() => setSelectedStudent(null)}
            showError={showError}
          />
        </section>

        <section className="panel panel-wide">
          <ViewStudents
            students={students}
            loading={loading}
            deletingId={deletingId}
            isRefreshing={isRefreshing}
            selectedStudentId={selectedStudent?._id || ""}
            onEdit={setSelectedStudent}
            onDelete={handleDelete}
            onRefresh={() => fetchStudents({ showLoader: false, showStatus: true })}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
