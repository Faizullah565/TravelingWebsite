function TestimonialCard({ image, name, location, message, rating }) {
  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body text-center">
        <img
          src={image}
          alt={name}
          className="rounded-circle mb-3"
          style={{ width: "80px", height: "80px", objectFit: "cover" }}
        />
        <h6 className="fw-bold">{name}</h6>
        <p className="text-muted">{location}</p>
        <p className="fst-italic">"{message}"</p>
        <div>
          {"⭐".repeat(rating)}
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
