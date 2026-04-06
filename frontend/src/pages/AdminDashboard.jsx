import { useEffect, useState } from "react";

import api from "../api/client";
import AnalyticsCharts from "../components/AnalyticsCharts";
import Shell from "../components/Shell";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    (async () => {
      const [usersResponse, analyticsResponse] = await Promise.all([
        api.get("/admin/users"),
        api.get("/admin/analytics"),
      ]);
      setUsers(usersResponse.data);
      setAnalytics(analyticsResponse.data);
    })();
  }, []);

  return (
    <Shell title="Admin Analytics Center">
      <section className="panel">
        <h3>System Users</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {analytics && (
        <>
          <section className="panel metrics-row">
            <div>
              <h4>Avg Resolution Time</h4>
              <p>{analytics.average_resolution_hours.toFixed(2)} hours</p>
            </div>
            <div>
              <h4>Total Solved Buckets</h4>
              <p>{analytics.solved_per_agent.length}</p>
            </div>
          </section>
          <AnalyticsCharts analytics={analytics} />
        </>
      )}
    </Shell>
  );
}
