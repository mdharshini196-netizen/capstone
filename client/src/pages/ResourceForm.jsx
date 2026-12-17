import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { request } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { CATEGORIES } from '../constants.js';

const EMPTY = { title: '', category: '', description: '', contactNumber: '', websiteLink: '' };

function isValidUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function ResourceForm() {
  const { id } = useParams(); // present when editing
  const editing = Boolean(id);
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(editing);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!editing) return;
    request(`/resources/${id}`)
      .then((r) =>
        setForm({
          title: r.title,
          category: r.category,
          description: r.description,
          contactNumber: r.contactNumber || '',
          websiteLink: r.websiteLink || '',
        })
      )
      .catch((err) => setServerError(err.message))
      .finally(() => setLoading(false));
  }, [id, editing]);

  function validate() {
    const e = {};
    if (form.title.trim().length < 3) e.title = 'Title must be at least 3 characters';
    if (!form.category) e.category = 'Choose a category';
    if (form.description.trim().length < 20) e.description = `Description must be at least 20 characters (${form.description.trim().length} so far)`;
    if (form.contactNumber && !/^[0-9+\-\s()]{3,20}$/.test(form.contactNumber.trim()))
      e.contactNumber = 'Use digits, spaces, + - ( ) only';
    if (form.websiteLink && !isValidUrl(form.websiteLink.trim()))
      e.websiteLink = 'Enter a full link, e.g. https://example.org';
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    setServerError('');
    try {
      await request(editing ? `/resources/${id}` : '/resources', {
        method: editing ? 'PUT' : 'POST',
        body: form,
        token,
      });
      navigate('/admin');
    } catch (err) {
      if (/token|authorized/i.test(err.message)) logout();
      setServerError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  if (loading) return <div className="container section"><p className="muted">Loading&hellip;</p></div>;

  return (
    <div className="container section narrow">
      <Link to="/admin" className="back">Back to dashboard</Link>
      <h1 className="page-title">{editing ? 'Edit resource' : 'Add resource'}</h1>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {serverError && <p className="alert" role="alert">{serverError}</p>}

        <label className="field">
          <span>Title</span>
          <input value={form.title} onChange={set('title')} />
          {errors.title && <small className="err">{errors.title}</small>}
        </label>

        <label className="field">
          <span>Category</span>
          <select value={form.category} onChange={set('category')}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
          {errors.category && <small className="err">{errors.category}</small>}
        </label>

        <label className="field">
          <span>Description</span>
          <textarea rows="6" value={form.description} onChange={set('description')} />
          {errors.description && <small className="err">{errors.description}</small>}
        </label>

        <label className="field">
          <span>Contact number (optional, add it for helplines and organisations)</span>
          <input value={form.contactNumber} onChange={set('contactNumber')} />
          {errors.contactNumber && <small className="err">{errors.contactNumber}</small>}
        </label>

        <label className="field">
          <span>Website link (optional)</span>
          <input value={form.websiteLink} onChange={set('websiteLink')} placeholder="https://" />
          {errors.websiteLink && <small className="err">{errors.websiteLink}</small>}
        </label>

        <button className="btn" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add resource'}</button>
      </form>
    </div>
  );
}
