import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { request } from '../api.js';

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    request(`/resources/${id}`)
      .then((data) => active && setResource(data))
      .catch((err) => active && setError(err.message));
    return () => { active = false; };
  }, [id]);

  if (error) return <div className="container section"><p className="alert" role="alert">{error}</p><Link to="/resources">Back to resources</Link></div>;
  if (!resource) return <div className="container section"><p className="muted">Loading&hellip;</p></div>;

  return (
    <div className="container section narrow">
      <Link to={`/resources?category=${encodeURIComponent(resource.category)}`} className="back">Back to {resource.category}</Link>
      <span className="tag">{resource.category}</span>
      <h1 className="page-title">{resource.title}</h1>
      <p className="detail-text">{resource.description}</p>

      <dl className="facts">
        {resource.contactNumber && (
          <>
            <dt>Contact number</dt>
            <dd><a href={`tel:${resource.contactNumber.replace(/[^\d+]/g, '')}`}>{resource.contactNumber}</a></dd>
          </>
        )}
        {resource.websiteLink && (
          <>
            <dt>Website</dt>
            <dd><a href={resource.websiteLink} target="_blank" rel="noreferrer">{resource.websiteLink}</a></dd>
          </>
        )}
        <dt>Added on</dt>
        <dd>{new Date(resource.dateAdded).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
      </dl>
    </div>
  );
}
