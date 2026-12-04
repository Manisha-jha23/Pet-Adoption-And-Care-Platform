import axios from "axios";
import { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [adoptions, setAdoptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAdoptions();
  }, []);

  const fetchAdoptions = async () => {
    try {
      const token = localStorage.getItem("adminToken");


      const response = await axios.get(
        "https://pet-care-backend-4llj.onrender.com/api/adoptions",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      setAdoptions(response.data);
    } catch (error) {
      console.error(error);
      setError("Failed to load adoption applications.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("adminToken");

        await axios.put(
      `https://pet-care-backend-4llj.onrender.com/api/adoptions/${id}/status`,
      {
        status: status,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

      // Refresh applications after updating
      fetchAdoptions();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to update application."
      );
    }
  };

  if (loading) {
    return <h2 className="message">Loading applications...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        {/* <h1>Admin Dashboard</h1> */}

       <div className="admin-title-row">
  <div>
    <h1>Admin Dashboard</h1>

    <p className="admin-subtitle">
      Manage pet adoption applications
    </p>
  </div>

  <button
    className="logout-button"
    onClick={() => {
      localStorage.removeItem("adminToken");
      localStorage.removeItem("admin");

      window.location.href = "/admin/login";
    }}
  >
    Logout
  </button>
</div>
        {adoptions.length === 0 ? (
          <p className="message">
            No adoption applications yet.
          </p>
        ) : (
          <div className="applications-list">
            {adoptions.map((application) => (
              <div
                className="application-card"
                key={application._id}
              >
                <div className="application-header">
                  <div>
                    <h2>
                      {application.pet?.name || "Unknown Pet"}
                    </h2>

                    <p>
                      {application.pet?.breed ||
                        "Unknown Breed"}
                    </p>
                  </div>

                  <span
                    className={`application-status ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </div>

                <div className="application-details">
                  <div>
                    <strong>Applicant</strong>
                    <p>{application.applicantName}</p>
                  </div>

                  <div>
                    <strong>Email</strong>
                    <p>{application.email}</p>
                  </div>

                  <div>
                    <strong>Phone</strong>
                    <p>{application.phone}</p>
                  </div>

                  <div>
                    <strong>Location</strong>
                    <p>{application.address}</p>
                  </div>
                </div>

                <div className="application-reason">
                  <strong>Reason for Adoption</strong>
                  <p>{application.reason}</p>
                </div>

                {application.status === "Pending" && (
                  <div className="application-actions">
                    <button
                      className="approve-button"
                      onClick={() =>
                        updateStatus(application._id, "Approved")
                      }
                    >
                      Approve
                    </button>

                    <button
                      className="reject-button"
                      onClick={() =>
                        updateStatus(application._id, "Rejected")
                      }
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;