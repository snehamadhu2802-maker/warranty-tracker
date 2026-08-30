import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://warranty-tracker-d77s.onrender.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Warranty Status
  const getStatus = (product) => {
    const expiry = new Date(product.purchaseDate);

    if (
      product.warrantyUnit === "Year" ||
      product.warrantyUnit === "Years"
    ) {
      expiry.setFullYear(
        expiry.getFullYear() + Number(product.warrantyPeriod)
      );
    } else {
      expiry.setMonth(
        expiry.getMonth() + Number(product.warrantyPeriod)
      );
    }

    const days = Math.ceil(
      (expiry - new Date()) / (1000 * 60 * 60 * 24)
    );

    if (days < 0) return "Expired";

    if (days <= 30) return "Expiring Soon";

    return "Active";
  };

  const stats = [
    {
      title: "Total Products",
      count: products.length,
      text: "Products tracked",
      icon: "bi-box-seam",
      bg: "bg-light",
      color: "text-dark",
    },
    {
      title: "Active Warranty",
      count: products.filter(
        (p) => getStatus(p) === "Active"
      ).length,
      text: "Currently protected",
      icon: "bi-shield-check",
      bg: "bg-success-subtle",
      color: "text-success",
    },
    {
      title: "Expiring Soon",
      count: products.filter(
        (p) => getStatus(p) === "Expiring Soon"
      ).length,
      text: "Needs attention",
      icon: "bi-exclamation-triangle",
      bg: "bg-warning-subtle",
      color: "text-warning",
    },
    {
      title: "Expired",
      count: products.filter(
        (p) => getStatus(p) === "Expired"
      ).length,
      text: "Warranty ended",
      icon: "bi-shield-x",
      bg: "bg-danger-subtle",
      color: "text-danger",
    },
  ];

  const recentProducts = [...products]
    .sort(
      (a, b) =>
        new Date(b.purchaseDate) -
        new Date(a.purchaseDate)
    )
    .slice(0, 5);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-dark"></div>

        <p className="text-muted mt-3">
          Loading dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-4 py-md-5">

      {/* Welcome */}
      <div className="card border-0 shadow mb-5 bg-dark text-white">
        <div className="card-body p-4 p-md-5">

          <div className="row align-items-center">

            <div className="col-md-8">

              <div className="d-flex align-items-center mb-3">

                <div
                  className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: "65px",
                    height: "65px",
                  }}
                >
                  <i className="bi bi-shield-check fs-2"></i>
                </div>

                <div>
                  <h1 className="fw-bold mb-0">
                    Warranty Dashboard
                  </h1>
                </div>

              </div>

              <p className="text-white-50 fs-5 mb-0">
                Manage your products and track every warranty in one place.
              </p>

            </div>

            <div className="col-md-4 text-center d-none d-md-block">
              <i className="bi bi-shield-lock display-1"></i>
            </div>

          </div>

        </div>
      </div>

      {/* Overview */}
      <div className="d-flex align-items-center mb-4">

        <div className="bg-dark text-white rounded-3 p-2 me-3">
          <i className="bi bi-grid-1x2-fill"></i>
        </div>

        <div>
          <h4 className="fw-bold mb-0">
            Warranty Overview
          </h4>

          <small className="text-muted">
            Quick summary of your warranty records
          </small>
        </div>

      </div>

      {/* Statistics */}
      <div className="row g-4 mb-5">

        {stats.map((stat) => (
          <div
            className="col-md-6 col-lg-3"
            key={stat.title}
          >
            <div className="card border-0 shadow-sm h-100">

              <div className="card-body p-4 d-flex justify-content-between align-items-center">

                <div>
                  <p className="text-muted mb-2">
                    {stat.title}
                  </p>

                  <h2 className="fw-bold mb-1">
                    {stat.count}
                  </h2>

                  <small className={stat.color}>
                    {stat.text}
                  </small>
                </div>

                <div
                  className={`${stat.bg} rounded-circle p-3`}
                >
                  <i
                    className={`bi ${stat.icon} fs-3 ${stat.color}`}
                  ></i>
                </div>

              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Quick Actions */}
      <div className="card border-0 shadow-sm mb-5">

        <div className="card-body p-4">

          <h4 className="fw-bold mb-4">
            <i className="bi bi-lightning-charge-fill me-2"></i>
            Quick Actions
          </h4>

          <div className="row g-3">

            <div className="col-md-4">
              <Link
                to="/add-product"
                className="btn btn-dark w-100 py-3"
              >
                <i className="bi bi-plus-circle me-2"></i>
                Add New Product
              </Link>
            </div>

            <div className="col-md-4">
              <Link
                to="/products"
                className="btn btn-outline-dark w-100 py-3"
              >
                <i className="bi bi-box-seam me-2"></i>
                View Products
              </Link>
            </div>

            <div className="col-md-4">
              <Link
                to="/reports"
                className="btn btn-outline-dark w-100 py-3"
              >
                <i className="bi bi-bar-chart me-2"></i>
                View Reports
              </Link>
            </div>

          </div>

        </div>
      </div>

      {/* Recent Products */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>
              <h4 className="fw-bold mb-1">
                <i className="bi bi-clock-history me-2"></i>
                Recent Products
              </h4>

              <small className="text-muted">
                Latest products added to your tracker
              </small>
            </div>

            <Link
              to="/products"
              className="btn btn-sm btn-outline-dark"
            >
              View All
              <i className="bi bi-arrow-right ms-1"></i>
            </Link>

          </div>

          {recentProducts.length > 0 ? (

            <div className="table-responsive">

              <table className="table table-hover align-middle mb-0">

                <thead className="table-light">
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Purchase Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {recentProducts.map((product) => {

                    const status = getStatus(product);

                    const badge =
                      status === "Active"
                        ? "bg-success"
                        : status === "Expiring Soon"
                        ? "bg-warning text-dark"
                        : "bg-danger";

                    return (
                      <tr key={product.id}>

                        <td>
                          <Link
                            to={`/products/${product.id}`}
                            className="fw-semibold text-dark text-decoration-none"
                          >
                            {product.name}
                          </Link>
                        </td>

                        <td>
                          {product.category}
                        </td>

                        <td>
                          {new Date(
                            product.purchaseDate
                          ).toLocaleDateString("en-GB")}
                        </td>

                        <td>
                          <span
                            className={`badge rounded-pill ${badge}`}
                          >
                            {status}
                          </span>
                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>

            </div>

          ) : (

            <div className="text-center py-5">

              <i className="bi bi-box-seam display-5 text-muted"></i>

              <h5 className="mt-3">
                No Products Yet
              </h5>

              <Link
                to="/add-product"
                className="btn btn-dark mt-2"
              >
                <i className="bi bi-plus-circle me-2"></i>
                Add Product
              </Link>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;