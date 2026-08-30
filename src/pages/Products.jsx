import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://warranty-tracker-d77s.onrender.com/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        return res.json();
      })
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
    const expiryDate = new Date(product.purchaseDate);

    if (
      product.warrantyUnit === "Year" ||
      product.warrantyUnit === "Years"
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

  // Delete Product
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `https://warranty-tracker-d77s.onrender.com/products/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      setProducts((prevProducts) =>
        prevProducts.filter(
          (product) => product.id !== id
        )
      );

      alert("Product deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to delete product!");
    }
  };

  // Categories
  const categories = [
    "All",
    ...new Set(
      products.map(
        (product) => product.category
      )
    ),
  ];

  // Filter Products
  const filteredProducts = products.filter(
    (product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    }
  );

  // Loading
  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div
          className="spinner-border text-dark"
          role="status"
        ></div>

        <p className="text-muted mt-3">
          Loading products...
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">

        <div className="d-flex align-items-center">

          <div className="bg-dark text-white rounded-3 p-2 me-3">
            <i className="bi bi-box-seam"></i>
          </div>

          <div>
            <h1 className="fw-bold mb-1">
              Products
            </h1>

            <p className="text-muted mb-0">
              Manage all your products and warranty details.
            </p>
          </div>

        </div>

        <Link
          to="/add-product"
          className="btn btn-dark"
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add Product
        </Link>

      </div>

      {/* Search & Filter */}
      <div className="card shadow-sm border-0 mb-4">

        <div className="card-body">

          <div className="row g-3">

            {/* Search */}
            <div className="col-md-8">

              <label className="form-label fw-semibold">
                Search Product
              </label>

              <div className="input-group">

                <span className="input-group-text">
                  <i className="bi bi-search"></i>
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search product..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />

              </div>

            </div>

            {/* Category */}
            <div className="col-md-4">

              <label className="form-label fw-semibold">
                Category
              </label>

              <select
                className="form-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                {categories.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
              </select>

            </div>

          </div>

        </div>

      </div>

      {/* Product Count */}
      <div className="mb-3">

        <span className="text-muted">
          Showing{" "}
          <strong>
            {filteredProducts.length}
          </strong>{" "}
          products
        </span>

      </div>

      {/* Products Grid */}
      <div className="row g-4">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((product) => {

            const status = getStatus(product);

            return (

              <div
                className="col-md-6 col-lg-4"
                key={product.id}
              >

                <div className="card shadow-sm border-0 h-100">

                  {/* Product Image */}
                  <div
                    className="bg-light d-flex justify-content-center align-items-center"
                    style={{
                      height: "200px",
                    }}
                  >

                    {product.image ? (

                      <img
                        src={product.image}
                        alt={product.name}
                        className="img-fluid"
                        style={{
                          maxHeight: "100%",
                          maxWidth: "100%",
                          objectFit: "contain",
                        }}
                      />

                    ) : (

                      <i className="bi bi-box-seam display-3 text-dark"></i>

                    )}

                  </div>

                  {/* Card Body */}
                  <div className="card-body">

                    {/* Category & Status */}
                    <div className="d-flex justify-content-between mb-2">

                      <span className="badge bg-secondary">
                        {product.category}
                      </span>

                      {status === "Active" && (
                        <span className="badge bg-success">
                          Active
                        </span>
                      )}

                      {status === "Expiring Soon" && (
                        <span className="badge bg-warning text-dark">
                          Expiring Soon
                        </span>
                      )}

                      {status === "Expired" && (
                        <span className="badge bg-danger">
                          Expired
                        </span>
                      )}

                    </div>

                    {/* Product Name */}
                    <h5 className="fw-bold">
                      {product.name}
                    </h5>

                    {/* Purchase Date */}
                    <p className="mb-1">

                      <strong>
                        Purchase Date:
                      </strong>{" "}

                      {new Date(
                        product.purchaseDate
                      ).toLocaleDateString("en-GB")}

                    </p>

                    {/* Warranty */}
                    <p className="mb-1">

                      <strong>
                        Warranty:
                      </strong>{" "}

                      {product.warrantyPeriod}{" "}
                      {product.warrantyUnit}

                    </p>

                    {/* Price */}
                    <p className="mb-3">

                      <strong>
                        Price:
                      </strong>{" "}

                      ₹
                      {Number(
                        product.price || 0
                      ).toLocaleString("en-IN")}

                    </p>

                    {/* Buttons */}
                    <div className="d-flex gap-2">

                      <Link
                        to={`/products/${product.id}`}
                        className="btn btn-dark flex-grow-1"
                      >
                        <i className="bi bi-eye me-1"></i>
                        View
                      </Link>

                      <Link
                        to={`/edit/${product.id}`}
                        className="btn btn-outline-secondary"
                      >
                        <i className="bi bi-pencil"></i>
                      </Link>

                      <button
                        className="btn btn-outline-danger"
                        onClick={() =>
                          deleteProduct(product.id)
                        }
                      >
                        <i className="bi bi-trash"></i>
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            );
          })

        ) : (

          <div className="col-12">

            <div className="card border-0 shadow-sm">

              <div className="card-body text-center py-5">

                <i className="bi bi-search display-4 text-muted"></i>

                <h4 className="fw-bold mt-3">
                  No Products Found
                </h4>

                <p className="text-muted">
                  Try searching for another product.
                </p>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Products;