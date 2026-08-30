import { Link } from "react-router-dom";

function About() {

  return (
    <div className="container-fluid py-5 px-4 px-md-5">

      {/* Page Header */}
      <div className="text-center mb-5">

        <div className="mb-3">
          <i className="bi bi-shield-check display-3 text-dark"></i>
        </div>

        <h1 className="fw-bold">
          About Warranty Tracker
        </h1>

        <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
          Warranty Tracker is a simple and user-friendly web application
          designed to help users manage and monitor product warranty
          information in one place.
        </p>

      </div>


      {/* About Project */}
      <div className="row g-4 mb-5">

        <div className="col-lg-7">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body p-4 p-md-5">

              <h3 className="fw-bold mb-3">
                <i className="bi bi-info-circle text-dark me-2"></i>
                About the Project
              </h3>

              <p className="text-muted">
                Warranty Tracker helps users keep track of the warranty
                details of their purchased products. Users can add products,
                view product information, edit details and remove products
                when they are no longer needed.
              </p>

              <p className="text-muted">
                The application automatically calculates the warranty
                status based on the purchase date and warranty period.
                This makes it easy to identify active, expiring soon and
                expired warranties.
              </p>

              <p className="text-muted mb-0">
                The project is built with React and uses JSON Server as a
                simple backend for storing product information.
              </p>

            </div>

          </div>

        </div>


        {/* Project Highlights */}
        <div className="col-lg-5">

          <div className="card border-0 shadow-sm h-100">

            <div className="card-body p-4 p-md-5">

              <h3 className="fw-bold mb-4">
                <i className="bi bi-star text-primary me-2"></i>
                Key Features
              </h3>

              <div className="d-flex mb-3">

                <i className="bi bi-plus-circle-fill text-primary fs-5 me-3"></i>

                <div>
                  <h6 className="fw-bold mb-1">
                    Add Products
                  </h6>

                  <p className="text-muted small mb-0">
                    Store product and warranty information easily.
                  </p>
                </div>

              </div>


              <div className="d-flex mb-3">

                <i className="bi bi-search text-primary fs-5 me-3"></i>

                <div>
                  <h6 className="fw-bold mb-1">
                    Search & Filter
                  </h6>

                  <p className="text-muted small mb-0">
                    Quickly find products by name or category.
                  </p>
                </div>

              </div>


              <div className="d-flex mb-3">

                <i className="bi bi-pencil-square text-primary fs-5 me-3"></i>

                <div>
                  <h6 className="fw-bold mb-1">
                    Edit Products
                  </h6>

                  <p className="text-muted small mb-0">
                    Update product information whenever required.
                  </p>
                </div>

              </div>


              <div className="d-flex mb-3">

                <i className="bi bi-trash text-danger fs-5 me-3"></i>

                <div>
                  <h6 className="fw-bold mb-1">
                    Delete Products
                  </h6>

                  <p className="text-muted small mb-0">
                    Remove products that are no longer needed.
                  </p>
                </div>

              </div>


              <div className="d-flex">

                <i className="bi bi-shield-check text-success fs-5 me-3"></i>

                <div>
                  <h6 className="fw-bold mb-1">
                    Warranty Status
                  </h6>

                  <p className="text-muted small mb-0">
                    Track active, expiring and expired warranties.
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* Technologies */}
      <div className="card border-0 shadow-sm mb-5">

        <div className="card-body p-4 p-md-5">

          <h3 className="fw-bold text-center mb-4">

            <i className="bi bi-code-slash text-primary me-2"></i>

            Technologies Used

          </h3>


          <div className="row g-4 text-center">

            <div className="col-6 col-md-3">

              <div className="border rounded p-4 h-100">

                <i className="bi bi-filetype-jsx display-5 text-dark"></i>

                <h5 className="fw-bold mt-3">
                  React
                </h5>

                <p className="text-muted small mb-0">
                  Frontend Library
                </p>

              </div>

            </div>


            <div className="col-6 col-md-3">

              <div className="border rounded p-4 h-100">

                <i className="bi bi-bootstrap display-5 text-dark"></i>

                <h5 className="fw-bold mt-3">
                  Bootstrap
                </h5>

                <p className="text-muted small mb-0">
                  UI Framework
                </p>

              </div>

            </div>


            <div className="col-6 col-md-3">

              <div className="border rounded p-4 h-100">

                <i className="bi bi-database display-5 text-dark"></i>

                <h5 className="fw-bold mt-3">
                  JSON Server
                </h5>

                <p className="text-muted small mb-0">
                  Backend / API
                </p>

              </div>

            </div>


            <div className="col-6 col-md-3">

              <div className="border rounded p-4 h-100">

                <i className="bi bi-signpost-2 display-5 text-dark"></i>

                <h5 className="fw-bold mt-3">
                  React Router
                </h5>

                <p className="text-muted small mb-0">
                  Page Navigation
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* How It Works */}
      <div className="card border-0 shadow-sm mb-5">

        <div className="card-body p-4 p-md-5">

          <h3 className="fw-bold text-center mb-5">

            <i className="bi bi-diagram-3 text-dark me-2"></i>

            How It Works

          </h3>


          <div className="row g-4 text-center">

            <div className="col-md-3">

              <div className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{
                  width: "60px",
                  height: "60px"
                }}
              >
                1
              </div>

              <h5 className="fw-bold">
                Add
              </h5>

              <p className="text-muted small">
                Add your product and warranty details.
              </p>

            </div>


            <div className="col-md-3">

              <div className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{
                  width: "60px",
                  height: "60px"
                }}
              >
                2
              </div>

              <h5 className="fw-bold">
                Track
              </h5>

              <p className="text-muted small">
                View all your products in one place.
              </p>

            </div>


            <div className="col-md-3">

              <div className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{
                  width: "60px",
                  height: "60px"
                }}
              >
                3
              </div>

              <h5 className="fw-bold">
                Monitor
              </h5>

              <p className="text-muted small">
                Check warranty status and expiry dates.
              </p>

            </div>


            <div className="col-md-3">

              <div className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{
                  width: "60px",
                  height: "60px"
                }}
              >
                4
              </div>

              <h5 className="fw-bold">
                Manage
              </h5>

              <p className="text-muted small">
                Edit or delete product information anytime.
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* CTA */}
      <div className="text-center">

        <h4 className="fw-bold">
          Start Managing Your Warranties
        </h4>

        <p className="text-muted">
          Keep all your product warranty information organized.
        </p>

        <Link
          to="/add-product"
          className="btn btn-dark"
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add Your First Product
        </Link>

      </div>

    </div>
  );
}

export default About;