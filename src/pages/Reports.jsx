import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Reports() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = "https://warranty-tracker-d77s.onrender.com";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(Array.isArray(data) ? data : []);

      } catch (error) {
        console.error(error);
        setError("Failed to load reports. Please try again.");

      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  // Calculate warranty status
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

    const today = new Date();

    const daysLeft = Math.ceil(
      (expiryDate - today) /
      (1000 * 60 * 60 * 24)
    );

    if (daysLeft < 0) {
      return "Expired";
    }

    if (daysLeft <= 30) {
      return "Expiring Soon";
    }

    return "Active";
  };


  // Total products
  const totalProducts = products.length;


  // Status counts
  const activeProducts = products.filter(
    (product) => getStatus(product) === "Active"
  ).length;

  const expiringProducts = products.filter(
    (product) => getStatus(product) === "Expiring Soon"
  ).length;

  const expiredProducts = products.filter(
    (product) => getStatus(product) === "Expired"
  ).length;


  // Category counts
  const categoryCounts = products.reduce(
    (acc, product) => {
      const category = product.category || "Other";

      acc[category] =
        (acc[category] || 0) + 1;

      return acc;
    },
    {}
  );


  // Percentage function
  const percentage = (value) => {
    if (totalProducts === 0) {
      return "0%";
    }

    return `${(value / totalProducts) * 100}%`;
  };


  // Loading
  if (loading) {
    return (
      <div className="container py-5 text-center">

        <div
          className="spinner-border text-primary"
          role="status"
        ></div>

        <p className="text-muted mt-3">
          Loading reports...
        </p>

      </div>
    );
  }


  return (
    <div className="container py-4 py-md-5">


      {/* Header */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h1 className="fw-bold mb-1">

            <i className="bi bi-bar-chart-fill text-primary me-2"></i>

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


      {/* Error */}

      {error && (

        <div className="alert alert-danger">

          <i className="bi bi-exclamation-circle me-2"></i>

          {error}

        </div>

      )}


      {/* Summary Cards */}

      <div className="row g-4 mb-4">


        {/* Total Products */}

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

              <div className="bg-light rounded-circle p-3">

                <i className="bi bi-box-seam fs-2 text-dark"></i>

              </div>

            </div>

          </div>

        </div>


        {/* Active */}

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

              <div className="bg-success-subtle rounded-circle p-3">

                <i className="bi bi-shield-check fs-2 text-success"></i>

              </div>

            </div>

          </div>

        </div>


        {/* Expiring Soon */}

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

              <div className="bg-warning-subtle rounded-circle p-3">

                <i className="bi bi-exclamation-triangle fs-2 text-warning"></i>

              </div>

            </div>

          </div>

        </div>


        {/* Expired */}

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

              <div className="bg-danger-subtle rounded-circle p-3">

                <i className="bi bi-shield-x fs-2 text-danger"></i>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* Status and Category */}

      <div className="row g-4 mb-4">


        {/* Warranty Status Summary */}

        <div className="col-lg-6">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body p-4">

              <h4 className="fw-bold mb-4">

                <i className="bi bi-pie-chart-fill text-primary me-2"></i>

                Warranty Status Summary

              </h4>


              {/* Active */}

              <div className="mb-4">

                <div className="d-flex justify-content-between mb-2">

                  <span>

                    <i className="bi bi-check-circle-fill text-success me-2"></i>

                    Active

                  </span>

                  <strong>
                    {activeProducts}
                  </strong>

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


              {/* Expiring Soon */}

              <div className="mb-4">

                <div className="d-flex justify-content-between mb-2">

                  <span>

                    <i className="bi bi-exclamation-triangle-fill text-warning me-2"></i>

                    Expiring Soon

                  </span>

                  <strong>
                    {expiringProducts}
                  </strong>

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


              {/* Expired */}

              <div>

                <div className="d-flex justify-content-between mb-2">

                  <span>

                    <i className="bi bi-x-circle-fill text-danger me-2"></i>

                    Expired

                  </span>

                  <strong>
                    {expiredProducts}
                  </strong>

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


        {/* Products by Category */}

        <div className="col-lg-6">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body p-4">

              <h4 className="fw-bold mb-4">

                <i className="bi bi-grid-fill text-primary me-2"></i>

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

                        <i className="bi bi-box text-muted me-2"></i>

                        {category}

                      </span>


                      <span className="badge bg-dark rounded-pill px-3">

                        {count}

                      </span>

                    </div>

                  )
                )

              ) : (

                <div className="text-center py-4">

                  <i className="bi bi-folder-x fs-1 text-muted"></i>

                  <p className="text-muted mt-2 mb-0">

                    No category data available.

                  </p>

                </div>

              )}

            </div>

          </div>

        </div>

      </div>


      {/* Product Warranty Report */}

      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">


          <div className="d-flex justify-content-between align-items-center mb-4">

            <div>

              <h4 className="fw-bold mb-1">

                <i className="bi bi-table text-primary me-2"></i>

                Product Warranty Report

              </h4>

              <small className="text-muted">

                Complete warranty information for all products

              </small>

            </div>


            <Link
              to="/add-product"
              className="btn btn-primary"
            >

              <i className="bi bi-plus-circle me-2"></i>

              Add Product

            </Link>

          </div>


          {products.length > 0 ? (

            <div className="table-responsive">

              <table className="table table-hover align-middle mb-0">


                <thead className="table-light">

                  <tr>

                    <th>Product</th>

                    <th>Category</th>

                    <th>Purchase Date</th>

                    <th>Warranty</th>

                    <th>Status</th>

                    <th className="text-center">
                      Action
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {products.map((product) => {

                    const status = getStatus(product);


                    const badgeClass =
                      status === "Active"
                        ? "bg-success"
                        : status === "Expired"
                        ? "bg-danger"
                        : "bg-warning text-dark";


                    return (

                      <tr key={product.id}>


                        <td className="fw-semibold">

                          {product.name}

                        </td>


                        <td>

                          <span className="badge bg-secondary">

                            {product.category}

                          </span>

                        </td>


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
                            className={`badge rounded-pill ${badgeClass}`}
                          >

                            {status}

                          </span>

                        </td>


                        <td className="text-center">

                          <Link
                            to={`/products/${product.id}`}
                            className="btn btn-sm btn-outline-primary"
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

                No Report Data Available

              </h5>

              <p className="text-muted">

                Add some products to generate warranty reports.

              </p>


              <Link
                to="/add-product"
                className="btn btn-primary"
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