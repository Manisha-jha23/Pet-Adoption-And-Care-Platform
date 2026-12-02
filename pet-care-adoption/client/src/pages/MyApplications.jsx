
import axios from "axios";
import { useEffect, useState } from "react";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      const token = localStorage.getItem("userToken");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      try {
        const response = await axios.get(
          "https://pet-care-backend-4llj.onrender.com/api/adoptions/my-applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setApplications(response.data);
      } catch (error) {
        console.error(error);
        setError(
          error.response?.data?.message ||
          "Failed to load your applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) {
    return <h2 className="message">Loading applications...</h2>;
  }

  return (
    <div className="my-applications-page">
      <div className="my-applications-container">
        <h1>My Adoption Applications 🐾</h1>

        <p className="applications-subtitle">
          Track the status of your adoption requests.
        </p>

        {error && <p className="form-message">{error}</p>}

        {!error && applications.length === 0 ? (
          <div className="no-applications">
            <h2>No Applications Yet</h2>
            <p>You haven't applied to adopt any pets.</p>
            <a href="/pets">Explore Pets →</a>
          </div>
        ) : (
          <div className="applications-grid">
            {applications.map((application) => (
              <div
                className="application-card"
                key={application._id}
              >
                <h2>
                  {application.pet?.name || "Pet details unavailable"}
                </h2>

                <p>
                  <strong>Applicant:</strong>{" "}
                  {application.applicantName}
                </p>

                <p>
                  <strong>Email:</strong> {application.email}
                </p>

                <p>
                  <strong>Applied On:</strong>{" "}
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span className={`application-status ${application.status.toLowerCase()}`}>
                    {application.status}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;
