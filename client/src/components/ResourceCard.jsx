import { Link } from 'react-router-dom';

export default function ResourceCard({ resource }) {
  const { _id, title, category, description, contactNumber } = resource;
  return (
    <article className="card">
      <span className="tag">{category}</span>
      <h3><Link to={`/resources/${_id}`}>{title}</Link></h3>
      <p className="clamp">{description}</p>
      <div className="card-foot">
        {contactNumber ? <a className="phone" href={`tel:${contactNumber.replace(/[^\d+]/g, '')}`}>{contactNumber}</a> : <span />}
        <Link to={`/resources/${_id}`} className="more">Read details</Link>
      </div>
    </article>
  );
}
