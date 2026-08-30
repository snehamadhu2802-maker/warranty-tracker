import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function ProductCard({ product }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="card h-100 shadow-sm border-0">
        <div className="card-body">

          {/* Product Name & Category */}
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h5 className="card-title fw-bold">
                {product.name}
              </h5>
              <span className="badge bg-secondary">
                {product.category}
              </span>
            </div>
            <i className="bi bi-box-seam fs-2 text-primary"></i>
          </div>

          <hr />

          {/* Purchase Date */}
          <p className="mb-2">
            <i className="bi bi-calendar3 me-2"></i>
            <strong>Purchase:</strong>{" "}
            {product.purchaseDate}
          </p>

          {/* Warranty */}
          <p className="mb-2">
            <i className="bi bi-shield-check me-2"></i>
            <strong>Warranty:</strong>{" "}
            {product.warrantyPeriod} {product.warrantyUnit}
          </p>

          {/* Price */}
          <p className="mb-2">
            <i className="bi bi-currency-rupee me-2"></i>
            <strong>Price:</strong>{" "}
            ₹{product.price}
          </p>

          {/* Warranty Status */}
          <p className="mb-3">
            <strong>Status:</strong>{" "}
            <StatusBadge purchaseDate={product.purchaseDate} warrantyPeriod={product.warrantyPeriod}
             warrantyUnit={product.warrantyUnit} />
          </p>

          {/* Buttons */}
          <div className="d-flex gap-2">
            <Link to={`/products/${product.id}`} className="btn btn-outline-primary btn-sm" >
              <i className="bi bi-eye me-1"></i>
              View
            </Link>

            <Link
              to={`/edit/${product.id}`}
              className="btn btn-outline-secondary btn-sm" >
              <i className="bi bi-pencil me-1"></i>
              Edit
            </Link>

            <button className="btn btn-outline-danger btn-sm" type="button" >
              <i className="bi bi-trash me-1"></i>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;