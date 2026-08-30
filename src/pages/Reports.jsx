import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Reports() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  // Warranty Status
  const getStatus = (product) => {
    const purchaseDate = new Date(product.purchaseDate);
    const expiryDate = new Date(purchaseDate);

    if (
      product.warrantyUnit === "Years" ||
      product.warrantyUnit === "Year"
    ) {
      expiryDate.setFullYear(
        expiryDate.getFullYear() +
        Number(product.warrantyPeriod)
      );
    } else {
      expiryDate.setMonth(
        expiryDate.getMonth() +
        Number(product.warrantyPeriod)
      );
    }

    const daysLeft = Math.ceil(
      (expiryDate - new Date()) /
      (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) return "Expired";
    if (daysLeft <= 30) return "Expiring Soon";

    return "Active";
  };

  const totalProducts = products.length;

  const activeProducts = products.filter(
    (p) => getStatus(p) === "Active"
  ).length;

  const expiringProducts = products.filter(
    (p) => getStatus(p) === "Expiring Soon"
  ).length;

  const expiredProducts = products.filter(
    (p) => getStatus(p) === "Expired"
  ).length;


  // Category Count
  const categoryCounts = products.reduce(
    (acc, product) => {
      acc[product.category] =
        (acc[product.category] || 0) + 1;

      return acc;
    },
    {}
  );


  if (loading) {
    return (
      <div className="container py-5 text-center">

        <div
          className="spinner-border text-dark"
          role="status"
        ></div>

        <p className="text-muted mt-3">
          Loading reports...
        </p>

      </div>
    );
  }


  const percentage = (value) =>
    totalProducts
      ? `${(value / totalProducts) * 100}%`
      : "0%";


  return (
    <div className="container py-5">


      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h1 className="fw-bold mb-1">

            <i className="bi bi-bar-chart-fill text-dark me-2"></i>

            Warranty Reports

          </h1>

          <p className="text-muted mb-0">
            Overview of your products and warranty status.
          </p>
        </div>

        <span className="badge bg-dark fs-6 px-3 py-2">
          {totalProducts} Products
        </span>

      </div>


      {/* Summary Cards */}
      <div className="row g-4 mb-4">

        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4 d-flex justify-content-between align-items-center">

              <div>
                <p className="text-muted mb-1">
                  Total Products
                </p>

                <h2 className="fw-bold mb-0">
                  {totalProducts}
                </h2>
              </div>

              <i className="bi bi-box-seam fs-1 text-dark"></i>

            </div>
          </div>
        </div>


        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4 d-flex justify-content-between align-items-center">

              <div>
                <p className="text-muted mb-1">
                  Active
                </p>

                <h2 className="fw-bold text-success mb-0">
                  {activeProducts}
                </h2>
              </div>

              <i className="bi bi-shield-check fs-1 text-success"></i>

            </div>
          </div>
        </div>


        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4 d-flex justify-content-between align-items-center">

              <div>
                <p className="text-muted mb-1">
                  Expiring Soon
                </p>

                <h2 className="fw-bold text-warning mb-0">
                  {expiringProducts}
                </h2>
              </div>

              <i className="bi bi-exclamation-triangle fs-1 text-warning"></i>

            </div>
          </div>
        </div>


        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4 d-flex justify-content-between align-items-center">

              <div>
                <p className="text-muted mb-1">
                  Expired
                </p>

                <h2 className="fw-bold text-danger mb-0">
                  {expiredProducts}
                </h2>
              </div>

              <i className="bi bi-shield-x fs-1 text-danger"></i>

            </div>
          </div>
        </div>

      </div>


      {/* Status & Category */}
      <div className="row g-4 mb-4">


        {/* Warranty Summary */}
        <div className="col-lg-6">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body p-4">

              <h4 className="fw-bold mb-4">
                <i className="bi bi-pie-chart text-dark me-2"></i>
                Warranty Status Summary
              </h4>


              <div className="mb-4">

                <div className="d-flex justify-content-between mb-2">
                  <span>
                    <i className="bi bi-check-circle text-success me-2"></i>
                    Active
                  </span>

                  <strong>{activeProducts}</strong>
                </div>

                <div className="progress">
                  <div
                    className="progress-bar bg-success"
                    style={{
                      width: percentage(activeProducts)
                    }}
                  ></div>
                </div>

              </div>


              <div className="mb-4">

                <div className="d-flex justify-content-between mb-2">
                  <span>
                    <i className="bi bi-exclamation-triangle text-warning me-2"></i>
                    Expiring Soon
                  </span>

                  <strong>{expiringProducts}</strong>
                </div>

                <div className="progress">
                  <div
                    className="progress-bar bg-warning"
                    style={{
                      width: percentage(expiringProducts)
                    }}
                  ></div>
                </div>

              </div>


              <div>

                <div className="d-flex justify-content-between mb-2">
                  <span>
                    <i className="bi bi-x-circle text-danger me-2"></i>
                    Expired
                  </span>

                  <strong>{expiredProducts}</strong>
                </div>

                <div className="progress">
                  <div
                    className="progress-bar bg-danger"
                    style={{
                      width: percentage(expiredProducts)
                    }}
                  ></div>
                </div>

              </div>

            </div>

          </div>

        </div>


        {/* Category Summary */}
        <div className="col-lg-6">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body p-4">

              <h4 className="fw-bold mb-4">
                <i className="bi bi-grid text-dark me-2"></i>
                Products by Category
              </h4>


              {Object.keys(categoryCounts).length > 0 ? (

                Object.entries(categoryCounts).map(
                  ([category, count]) => (

                    <div
                      key={category}
                      className="d-flex justify-content-between align-items-center border-bottom py-3"
                    >

                      <span>
                        <i className="bi bi-box text-dark me-2"></i>
                        {category}
                      </span>

                      <span className="badge bg-dark rounded-pill px-3">
                        {count}
                      </span>

                    </div>

                  )
                )

              ) : (

                <p className="text-muted">
                  No category data available.
                </p>

              )}

            </div>

          </div>

        </div>

      </div>


      {/* Product Report */}
      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <h4 className="fw-bold mb-4">
            <i className="bi bi-table text-dark me-2"></i>
            Product Warranty Report
          </h4>


          {products.length > 0 ? (

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead className="table-light">

                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Purchase Date</th>
                    <th>Warranty</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>

                </thead>


                <tbody>

                  {products.map((product) => {

                    const status = getStatus(product);

                    return (

                      <tr key={product.id}>

                        <td className="fw-semibold">
                          {product.name}
                        </td>

                        <td>{product.category}</td>

                        <td>
                          {new Date(
                            product.purchaseDate
                          ).toLocaleDateString("en-GB")}
                        </td>

                        <td>
                          {product.warrantyPeriod}{" "}
                          {product.warrantyUnit}
                        </td>


                        <td>

                          <span
                            className={`badge ${
                              status === "Active"
                                ? "bg-success"
                                : status === "Expired"
                                ? "bg-danger"
                                : "bg-warning text-dark"
                            }`}
                          >
                            {status}
                          </span>

                        </td>


                        <td>

                          <Link
                            to={`/products/${product.id}`}
                            className="btn btn-sm btn-dark"
                          >

                            <i className="bi bi-eye me-1"></i>

                            View

                          </Link>

                        </td>

                      </tr>

                    );

                  })}

                </tbody>

              </table>

            </div>

          ) : (

            <div className="text-center py-5">

              <i className="bi bi-bar-chart display-4 text-muted"></i>

              <h5 className="mt-3 fw-bold">
                No report data available
              </h5>

              <p className="text-muted">
                Add some products to generate reports.
              </p>

              <Link
                to="/add-product"
                className="btn btn-dark"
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

export default Reports;