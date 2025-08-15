function DestinationCard({ image, title, description }) {
  return (
    <div className="card shadow-sm border-0 h-100">
      <img src={image} className="card-img-top" alt={title} />
      <div className="card-body">
        <h5 className="card-title fw-bold">{title}</h5>
        <p className="card-text">{description}</p>
      </div>
    </div>
  );
}

export default DestinationCard;
