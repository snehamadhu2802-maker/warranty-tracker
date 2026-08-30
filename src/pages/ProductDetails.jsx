import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    fetch(`http://localhost:3000/products/${id}`)
      .then((res) => {

        if (!res.ok) {
          throw new Error("Product not found");
        }

        return res.json();

      })
      .then((data) => {

        setProduct(data);
        setLoading(false);

      })
      .catch((error) => {

        console.error(error);
        setLoading(false);

      });

  }, [id]);


  // Warranty Status
  const getStatus = () => {

    if (!product) return "";

    const purchaseDate =
      new Date(product.purchaseDate);

    const expiryDate =
      new Date(purchaseDate);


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


    if (expiryDate < today) {

      return "Expired";

    }


    const daysLeft =
      Math.ceil(
        (expiryDate - today) /
        (1000 * 60 * 60 * 24)
      );


    if (daysLeft <= 30) {

      return "Expiring Soon";

    }


    return "Active";

  };


  if (loading) {

    return (

      <div className="container py-5 text-center">

        <div
          className="spinner-border text-primary"
          role="status"
        ></div>

        <p className="text-muted mt-3">

          Loading product...

        </p>

      </div>

    );

  }


  if (!product) {

    return (

      <div className="container py-5">

        <div className="alert alert-danger">

          Product not found.

        </div>

        <Link
          to="/products"
          className="btn btn-primary"
        >

          <i className="bi bi-arrow-left me-2"></i>

          Back to Products

        </Link>

      </div>

    );

  }


  const status = getStatus();


  return (

    <div className="container py-5">


      {/* Page Header */}

      <div className="d-flex align-items-center gap-3 mb-4">

        <Link
          to="/products"
          className="btn btn-outline-secondary"
        >

          <i className="bi bi-arrow-left"></i>

        </Link>


        <div>

          <h1 className="fw-bold mb-1">

            Product Details

          </h1>

          <p className="text-muted mb-0">

            View complete product and warranty information.

          </p>

        </div>

      </div>



      {/* Product Card */}

      <div className="card border-0 shadow-sm">

        <div className="card-body p-4 p-md-5">

          <div className="row g-5">


            {/* Product Image */}

            <div className="col-md-5">

              <div
                className="bg-light rounded d-flex justify-content-center align-items-center"
                style={{
                  minHeight: "350px"
                }}
              >

                {product.image ? (

                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid rounded"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "350px",
                      objectFit: "contain"
                    }}
                  />

                ) : (

                  <div className="text-center">

                    <i className="bi bi-box-seam display-1 text-primary"></i>

                    <p className="text-muted mt-3 mb-0">

                      No image available

                    </p>

                  </div>

                )}

              </div>

            </div>



            {/* Product Information */}

            <div className="col-md-7">


              {/* Category + Status */}

              <div className="d-flex flex-wrap gap-2 mb-3">

                <span className="badge bg-secondary">

                  <i className="bi bi-tag me-1"></i>

                  {product.category}

                </span>


                {status === "Active" && (

                  <span className="badge bg-success">

                    <i className="bi bi-check-circle me-1"></i>

                    Active

                  </span>

                )}


                {status === "Expiring Soon" && (

                  <span className="badge bg-warning text-dark">

                    <i className="bi bi-exclamation-triangle me-1"></i>

                    Expiring Soon

                  </span>

                )}


                {status === "Expired" && (

                  <span className="badge bg-danger">

                    <i className="bi bi-x-circle me-1"></i>

                    Expired

                  </span>

                )}

              </div>



              {/* Product Name */}

              <h2 className="fw-bold mb-4">

                {product.name}

              </h2>



              {/* Details */}

              <div className="border rounded">


                {/* Purchase Date */}

                <div className="d-flex justify-content-between p-3 border-bottom">

                  <span className="text-muted">

                    <i className="bi bi-calendar me-2"></i>

                    Purchase Date

                  </span>

                  <strong>

                    {product.purchaseDate}

                  </strong>

                </div>



                {/* Warranty */}

                <div className="d-flex justify-content-between p-3 border-bottom">

                  <span className="text-muted">

                    <i className="bi bi-shield-check me-2"></i>

                    Warranty

                  </span>

                  <strong>

                    {product.warrantyPeriod}{" "}

                    {product.warrantyUnit}

                  </strong>

                </div>



                {/* Price */}

                <div className="d-flex justify-content-between p-3 border-bottom">

                  <span className="text-muted">

                    <i className="bi bi-currency-rupee me-2"></i>

                    Purchase Price

                  </span>

                  <strong>

                    ₹
                    {Number(
                      product.price || 0
                    ).toLocaleString("en-IN")}

                  </strong>

                </div>



                {/* Status */}

                <div className="d-flex justify-content-between p-3">

                  <span className="text-muted">

                    <i className="bi bi-info-circle me-2"></i>

                    Warranty Status

                  </span>

                  <strong>

                    {status}

                  </strong>

                </div>


              </div>



              {/* Description */}

              {product.description && (

                <div className="mt-4">

                  <h5 className="fw-bold">

                    Description

                  </h5>

                  <p className="text-muted">

                    {product.description}

                  </p>

                </div>

              )}



              {/* Buttons */}

              <div className="mt-4">

                <Link
                  to="/products"
                  className="btn btn-outline-secondary"
                >

                  <i className="bi bi-arrow-left me-2"></i>

                  Back to Products

                </Link>

              </div>


            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ProductDetails;