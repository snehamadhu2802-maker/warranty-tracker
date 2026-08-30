import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    purchaseDate: "",
    warrantyPeriod: "",
    warrantyUnit: "Years",
    price: "",
    image: "",
    description: ""
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);


  // Get existing product
  useEffect(() => {

    fetch(`http://localhost:3000/products/${id}`)
      .then((response) => {

        if (!response.ok) {
          throw new Error("Product not found");
        }

        return response.json();

      })
      .then((product) => {

        setFormData({
          name: product.name || "",
          category: product.category || "",
          purchaseDate: product.purchaseDate || "",
          warrantyPeriod: product.warrantyPeriod || "",
          warrantyUnit: product.warrantyUnit || "Years",
          price: product.price || "",
          image: product.image || "",
          description: product.description || ""
        });

        setLoading(false);

      })
      .catch((error) => {

        console.error(error);
        setLoading(false);

      });

  }, [id]);


  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };


  // Update product
  const handleSubmit = async (e) => {

    e.preventDefault();

    setUpdating(true);

    try {

      const response = await fetch(
        `http://localhost:3000/products/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            ...formData,
            warrantyPeriod: Number(formData.warrantyPeriod),
            price: Number(formData.price)
          })
        }
      );


      if (!response.ok) {
        throw new Error("Failed to update product");
      }


      alert("Product updated successfully!");

      navigate("/products");

    } catch (error) {

      console.error(error);

      alert("Failed to update product.");

    } finally {

      setUpdating(false);

    }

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
          Loading product...
        </p>

      </div>

    );

  }


  return (

    <div className="container py-5">


      {/* Back Button */}
      <button
        type="button"
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate("/products")}
      >

        <i className="bi bi-arrow-left me-2"></i>
        Back to Products

      </button>


      {/* Header */}
      <div className="mb-4">

        <h1 className="fw-bold">

          <i className="bi bi-pencil-square text-primary me-2"></i>

          Edit Product

        </h1>

        <p className="text-muted">
          Update product and warranty information.
        </p>

      </div>


      {/* Form */}
      <div className="card shadow-sm border-0">

        <div className="card-body p-4 p-md-5">

          <form onSubmit={handleSubmit}>

            <div className="row g-4">


              {/* Product Name */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Product Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* Category */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Category
                </label>

                <select
                  className="form-select"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select category
                  </option>

                  <option value="Laptop">
                    Laptop
                  </option>

                  <option value="Mobile">
                    Mobile
                  </option>

                  <option value="TV">
                    TV
                  </option>

                  <option value="Refrigerator">
                    Refrigerator
                  </option>

                  <option value="Washing Machine">
                    Washing Machine
                  </option>

                  <option value="Electronics">
                    Electronics
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              {/* Purchase Date */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Purchase Date
                </label>

                <input
                  type="date"
                  className="form-control"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* Warranty */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Warranty Period
                </label>

                <div className="input-group">

                  <input
                    type="number"
                    className="form-control"
                    name="warrantyPeriod"
                    value={formData.warrantyPeriod}
                    onChange={handleChange}
                    min="1"
                    required
                  />

                  <select
                    className="form-select"
                    name="warrantyUnit"
                    value={formData.warrantyUnit}
                    onChange={handleChange}
                  >

                    <option value="Years">
                      Years
                    </option>

                    <option value="Months">
                      Months
                    </option>

                  </select>

                </div>

              </div>


              {/* Purchase Price */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Purchase Price
                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    ₹
                  </span>

                  <input
                    type="number"
                    className="form-control"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    required
                  />

                </div>

              </div>


              {/* Product Image Link */}
              <div className="col-md-6">

                <label className="form-label fw-semibold">
                  Product Image Link
                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    <i className="bi bi-image"></i>
                  </span>

                  <input
                    type="url"
                    className="form-control"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://example.com/product-image.jpg"
                  />

                </div>

                <small className="text-muted">
                  Paste the image URL here.
                </small>

              </div>


              {/* Image Preview */}
              {formData.image && (

                <div className="col-12">

                  <div className="border rounded p-3 text-center">

                    <p className="fw-semibold mb-3">
                      Image Preview
                    </p>

                    <img
                      src={formData.image}
                      alt="Product Preview"
                      className="img-fluid rounded"
                      style={{
                        maxHeight: "200px",
                        objectFit: "contain"
                      }}
                    />

                  </div>

                </div>

              )}


              {/* Description */}
              <div className="col-12">

                <label className="form-label fw-semibold">
                  Description
                </label>

                <textarea
                  className="form-control"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                ></textarea>

              </div>


              {/* Buttons */}
              <div className="col-12">

                <hr />

                <div className="d-flex gap-2">

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={updating}
                  >

                    {updating ? (

                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Updating...
                      </>

                    ) : (

                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        Update Product
                      </>

                    )}

                  </button>


                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/products")}
                  >

                    <i className="bi bi-x-circle me-2"></i>
                    Cancel

                  </button>

                </div>

              </div>

            </div>

          </form>

        </div>

      </div>

    </div>

  );
}

export default EditProduct;