
const PageItem = ({ details }) => {
  const { title, price, description, image, badge, oldPrice, rating } = details;

  return (
    <div className="product-card">
      {badge && (
        <span className="badge" style={{
          position: 'absolute',
          top: 16,
          left: 16,
          background: badge === 'NEW' ? '#00c896' : badge === 'SALE' ? '#ff6b6b' : '#222',
          color: '#fff',
          fontWeight: 600,
          fontSize: '0.8rem',
          borderRadius: 6,
          padding: '0.25rem 0.7rem',
          zIndex: 2
        }}>{badge}</span>
      )}
      <img src={image} alt={title} className="product-image" style={{ marginBottom: 16, borderRadius: 8, width: '100%', maxWidth: 180, boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }} />
      <div className="product-title" style={{ marginBottom: 4 }}>{title}</div>
      <div style={{ color: '#888', fontSize: '0.95rem', marginBottom: 8 }}>{description}</div>
      <div className="product-price" style={{ marginBottom: 8 }}>
        {oldPrice && <span style={{ color: '#bbb', textDecoration: 'line-through', marginRight: 8, fontSize: '1rem' }}>${oldPrice}</span>}
        <span style={{ color: '#00c896', fontWeight: 700, fontSize: '1.1rem' }}>${price}</span>
      </div>
      {rating && rating.rate && (
        <div style={{ color: '#ffb400', fontWeight: 500, fontSize: '0.95rem', marginBottom: 8, display: 'flex', alignItems: 'center' }}>
          <span style={{ marginRight: 4 }}>★</span>
          {rating.rate}
          {rating.count !== undefined && (
            <span style={{ color: '#888', fontWeight: 400, fontSize: '0.9rem', marginLeft: 6 }}>
              ({rating.count})
            </span>
          )}
        </div>
      )}
      <button className="btn-primary" style={{ marginTop: 8 }}>Add to Cart</button>
    </div>
  );
};

export default PageItem;
