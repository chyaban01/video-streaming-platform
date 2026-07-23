import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard">

        <div className="dashboard-header">
          <h1>Creator Dashboard </h1>
          <p>Welcome back! Here's an overview of your channel performance.</p>
        </div>

        {/* Statistics Cards */}

        <div className="stats">

          <div className="card">
            <h2>Total Videos</h2>
            <h3>24</h3>
            <span>+3 this month</span>
          </div>

          <div className="card">
            <h2>Total Views</h2>
            <h3>1.2M</h3>
            <span>+15% Growth</span>
          </div>

          <div className="card">
            <h2>Subscribers</h2>
            <h3>18.4K</h3>
            <span>+480 New</span>
          </div>

          <div className="card">
            <h2>Revenue</h2>
            <h3>₹25,000</h3>
            <span>This Month</span>
          </div>

        </div>

        {/* Recent Uploads */}

        <section className="section">

          <h2>Recent Uploads</h2>

          <table className="video-table">

            <thead>

              <tr>

                <th>Video Title</th>
                <th>Views</th>
                <th>Status</th>
                <th>Uploaded</th>

              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Learn React in 30 Minutes</td>
                <td>120K</td>
                <td><span className="published">Published</span></td>
                <td>3 Days Ago</td>
              </tr>

              <tr>
                <td>Node.js Crash Course</td>
                <td>95K</td>
                <td><span className="published">Published</span></td>
                <td>5 Days Ago</td>
              </tr>

              <tr>
                <td>JavaScript Complete Guide</td>
                <td>81K</td>
                <td><span className="draft">Draft</span></td>
                <td>1 Week Ago</td>
              </tr>

            </tbody>

          </table>

        </section>

        {/* Analytics */}

        <section className="section">

          <h2>Channel Analytics</h2>

          <div className="analytics">

            <div className="analytics-card">
              <h3>Weekly Views</h3>
              <p>📈 340K</p>
              <small>+12% from last week</small>
            </div>

            <div className="analytics-card">
              <h3>Watch Time</h3>
              <p>🕒 420 Hours</p>
              <small>Excellent engagement</small>
            </div>

            <div className="analytics-card">
              <h3>Likes</h3>
              <p>❤️ 18.5K</p>
              <small>+1.5K this week</small>
            </div>

          </div>

        </section>

        {/* Quick Actions */}

        <section className="section">

          <h2>Quick Actions</h2>

          <div className="actions">

            <button>Upload New Video</button>

            <button>Manage Videos</button>

            <button>View Analytics</button>

            <button>Edit Profile</button>

          </div>

        </section>

      </div>

      <Footer />
    </>
  );
}

export default Dashboard;