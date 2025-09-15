import { useEffect, useState } from "react";
import api from "../src/lib/api";

export default function Organizations() {
  const [orgs, setOrgs] = useState([]);
  const [token, setToken] = useState(null);

  // Load token + organizations on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      alert("No token found. Please log in again.");
      window.location.href = "/login";
      return;
    }
    setToken(storedToken);

    fetchOrgs();
  }, []);

  const fetchOrgs = async () => {
    try {
      const res = await api.get("/organizations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Organizations response:", res.data);
      setOrgs(res.data);
    } catch (err) {
      console.error("Fetch orgs error:", err.response?.data || err);
      alert("Failed to fetch organizations. Please log in again.");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
  }
  // ✅ Replace your old createOrg with this one
  const createOrg = async () => {
    if (!token) {
      alert("You must be logged in to create organizations.");
      return;
    }

    const name = prompt("Org Name?");
    if (!name) return;

    const description = prompt("Description?") || "";

    try {
      const createRes = await api.post(
        "/organizations",
        { organization: { name, description } },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Create response:", createRes.data);

      const res = await api.get("/organizations", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Organizations response:", res.data);

      setOrgs(res.data);
    } catch (err) {
      console.error("Create org error:", err.response?.data || err);
      alert("Failed to create organization. Check backend logs.");
    }
  };

  // rest of your code (editOrg, deleteOrg, logout)...
  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out!");
    window.location.href = "/login";
  };

  const editOrg = async (id) => {
    console.log("Edit org", id);
    const name = prompt("New Org Name?");
    if (!name) return;
    
    const description = prompt("New Description?") || "";
    const res = await api.put(`/organizations/${id}`,
      { organization: { name, description } },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log("Edit org response:", res);

    // Refresh the list after editing
    if (res.status === 200){
      fetchOrgs();
    }
    
  }
  const deleteOrg = async (id) => {
    console.log("Delete org", id);
    const res = await api.delete(`/organizations/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("Delete org response:", res);

    // Refresh the list after deletion
    if (res.status === 200){
      fetchOrgs();
    } 
  }
  const viewOrg = async (id) => {
    console.log("View org", id);
    const res = await api.get(`/organizations/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("View org response:", res);
    
    // alert(`Organization Details:\nName: ${res.data.name}\nDescription: ${res.data.description}`);
  }

  return (
    <div>
      <h1>Organizations</h1>
      <button onClick={createOrg}>➕ Add Organization</button>
      <button onClick={handleLogout}>🚪 Logout</button>
      <ul>
        {orgs.map((org) => (
          <li key={org.id}>
            <strong>{org.name}</strong>: {org.description}
            <button onClick={() => editOrg(org.id)}>✏️ Edit</button>
            <button onClick={() => deleteOrg(org.id)}>🗑️ Delete</button>
            <button onClick={() => viewOrg(org.id)}>🗑️ View</button>

          </li>
        ))}
      </ul>
    </div>
  );
}
