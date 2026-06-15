import axios from "axios";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Home() {
  const [stats, setStats] = useState({
  totalIssues: 0,
  openIssues: 0,
  completedIssues: 0,
});

const [issues, setIssues] = useState([]);

useEffect(() => {
  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return;

      const response = await axios.get(
        "http://localhost:5000/issues/stats/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(response.data);
    } catch (error) {
      console.log("Stats not loaded", error.message);
    }
  };

  const fetchIssues = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return;

    const response = await axios.get(
      "http://localhost:5000/issues",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setIssues(response.data.slice(0, 3)); // show only 3 latest
  } catch (error) {
    console.log("Issues not loaded");
  }
};

fetchIssues();

  fetchStats();
}, []);


  return (
    <div className="app-container">
      <section className="top-nav">
        <div>
          <h2>AI Issue Tracker</h2>
          <p>Developer Workspace</p>
        </div>

        <nav>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/create-project">Create Project</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/create-issue">Create Issue</Link>
          <Link to="/issues">Issues</Link>
        </nav>
      </section>

      

      <div className="product-visual">
  <div className="visual-header">
    <span></span>
    <span></span>
    <span></span>
  </div>

  <div className="visual-stats">
    <div>
      <h4>{stats.totalIssues}</h4>
      <p>Total Issues</p>
    </div>
    <div>
      <h4>{stats.openIssues}</h4>
      <p>Open</p>
    </div>
    <div>
      <h4>{stats.completedIssues}</h4>
      <p>Resolved</p>
    </div>
  </div>

  {issues.map((issue) => (
  <div
    key={issue.id}
    className={`issue-preview ${issue.status}`}
  >
    <strong>{issue.title}</strong>
    <p>
      Priority: {issue.priority} • Status: {issue.status}
    </p>
  </div>
))}
</div>

      <section className="features">
        {/* keep your feature cards here */}
      </section>

      <section className="focus-section">
  <h2>Main Focus of the Application</h2>

  <div className="focus-grid">
    <div>
      <h3>Authentication</h3>
      <p>Secure login using JWT and bcrypt password hashing.</p>
    </div>

    <div>
      <h3>Project Workflow</h3>
      <p>Create projects and connect issues to real development work.</p>
    </div>

    <div>
      <h3>Issue Lifecycle</h3>
      <p>Track issues from open to in-progress to completed.</p>
    </div>

    <div>
      <h3>Analytics</h3>
      <p>Dashboard statistics powered by PostgreSQL aggregation queries.</p>
    </div>
  </div>
</section>

<section className="about-section">
  <h2>About the Application</h2>

  <p>
    AI Issue Tracker is a full-stack developer productivity platform designed
    to manage projects, track issues, and monitor development workflows in
    real time. It combines secure authentication, structured data management,
    and interactive dashboards to provide a seamless experience for teams.
  </p>

  <div className="about-grid">
    <div>
      <h3>Architecture</h3>
      <p>
        Built using a modern full-stack architecture with React frontend,
        Node.js + Express backend, and PostgreSQL for persistent storage.
      </p>
    </div>

    <div>
      <h3>Security</h3>
      <p>
        Implements JWT-based authentication and bcrypt password hashing to
        ensure secure user sessions and protected APIs.
      </p>
    </div>

    <div>
      <h3>Scalability</h3>
      <p>
        Modular API design with separate routes for users, projects, and issues,
        making the system scalable and maintainable.
      </p>
    </div>

    <div>
      <h3>Data Insights</h3>
      <p>
        Uses SQL aggregation and real-time API integration to provide analytics
        dashboards and visual insights using charts.
      </p>
    </div>
  </div>
</section>

    <footer className="footer">
  <p>Built by Sandhiya • Full Stack Project • 2026</p>
    </footer>
  </div>
    
  );
}

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/users/register",
      form
    );

    alert(response.data.message);
  } catch (error) {
    alert(error.response?.data?.message || "Register failed");
    console.log(error);
  }
};

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={handleRegister}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <br />

        <input name="email" placeholder="Email" onChange={handleChange} />
        <br />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:5000/users/login",
      form
    );

    localStorage.setItem("token", response.data.token);
    alert("Login successful");
  } catch (error) {
    alert(error.response?.data?.message || "Login failed");
    console.log(error);
  }
};

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input name="email" placeholder="Email" onChange={handleChange} />
        <br />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await axios.get(
        "http://localhost:5000/issues/stats/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(response.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load stats");
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const chartData = stats
    ? [
        { name: "Total", value: stats.totalIssues },
        { name: "Open", value: stats.openIssues },
        { name: "Done", value: stats.completedIssues },
      ]
    : [];

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={fetchStats}>Load Stats</button>

      {stats && (
        <div>
          <p>Total Issues: {stats.totalIssues}</p>
          <p>Open Issues: {stats.openIssues}</p>
          <p>Completed Issues: {stats.completedIssues}</p>

          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-issue" element={<CreateIssue />} />
        <Route path="/issues" element={<Issues />} />
        <Route path="/create-project" element={<CreateProject />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </BrowserRouter>
  );
}

function CreateIssue() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    projectId: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateIssue = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post("http://localhost:5000/issues", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Issue created successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create issue");
    }
  };

  return (
    <div>
      <h2>Create Issue</h2>

      <form onSubmit={handleCreateIssue}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <br />

        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <br />

        <input name="priority" placeholder="Priority" onChange={handleChange} />
        <br />

        <input name="projectId" placeholder="Project ID" onChange={handleChange} />
        <br />

        <button type="submit">Create Issue</button>
      </form>
    </div>
  );
}

function Issues() {
  const [issues, setIssues] = useState([]);

  const fetchIssues = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await axios.get("http://localhost:5000/issues", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIssues(response.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load issues");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/issues/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchIssues();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update issue");
    }
  };

  const deleteIssue = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/issues/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchIssues();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete issue");
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  return (
    <div>
      <h2>All Issues</h2>

      <button onClick={fetchIssues}>Load Issues</button>

      {issues.map((issue) => (
        <div key={issue.id}>
          <h3>{issue.title}</h3>
          <p>{issue.description}</p>
          <p>Priority: {issue.priority}</p>
          <p>Status: {issue.status}</p>
          <button onClick={() => updateStatus(issue.id, "in-progress")}>
            Mark In Progress
          </button>

          <button onClick={() => updateStatus(issue.id, "done")}>
            Mark Done
          </button>

          <button onClick={() => deleteIssue(issue.id)}>
            Delete Issue
          </button>
          <hr />
        </div>
      ))}
    </div>
  );
}

function CreateProject() {
  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post("http://localhost:5000/projects", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Project created successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create project");
    }
  };

  return (
    <div>
      <h2>Create Project</h2>

      <form onSubmit={handleCreateProject}>
        <input name="name" placeholder="Project Name" onChange={handleChange} />
        <br />

        <input
          name="description"
          placeholder="Project Description"
          onChange={handleChange}
        />
        <br />

        <button type="submit">Create Project</button>
      </form>
    </div>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await axios.get("http://localhost:5000/projects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProjects(response.data);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load projects");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div>
      <h2>All Projects</h2>

      <button onClick={fetchProjects}>Refresh Projects</button>

      {projects.map((project) => (
        <div key={project.id}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p>Project ID: {project.id}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;