import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { request } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminDashboard() {
  const { token, admin, logout } = useAuth();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      setResources(await request('/resources'));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(r) {
    if (!window.confirm(`Delete "${r.title}"? This cannot be undone.`)) return;
    try {
      await request(`/resources/${r._id}`, { method: 'DELETE', token });
      setResources((list) => list.filter((x) => x._id !== r._id));
    } catch (err) {
      if (/token|authorized/i.test(err.message)) logout(); // expired session
      setError(err.message);
    }
  }

  return (
    <div className="container section">
      <div className="bar">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="muted">Signed in as {admin?.name}. {resources.length} resources published.</p>
        </div>
        <Link to="/admin/resources/new" className="btn">Add resource</Link>
      </div>

      {error && <p className="alert" role="alert">{error}</p>}
      {loading && <p className="muted">Loading&hellip;</p>}
      {!loading && resources.length === 0 && <p className="muted">No resources yet. Add the first one.</p>}

      {resources.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Title</th><th>Category</th><th>Contact</th><th>Added</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {resources.map((r) => (
                <tr key={r._id}>
                  <td><Link to={`/resources/${r._id}`}>{r.title}</Link></td>
                  <td>{r.category}</td>
                  <td>{r.contactNumber || '-'}</td>
                  <td>{new Date(r.dateAdded).toLocaleDateString('en-IN')}</td>
                  <td className="actions">
                    <Link to={`/admin/resources/${r._id}/edit`}>Edit</Link>
                    <button className="link-btn danger" onClick={() => handleDelete(r)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
