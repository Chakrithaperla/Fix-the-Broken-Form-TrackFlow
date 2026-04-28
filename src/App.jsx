import { useState } from "react";
import api from "./api";

const EMPTY_FORM = {
  title: "",
  description: "",
  stepsCount: "",
};

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ FIX 1: Proper validation
  const validate = (data) => {
    const errs = {};

    if (!data.title.trim()) {
      errs.title = "Title is required";
    }

    if (!data.description.trim()) {
      errs.description = "Description is required";
    }

    if (!data.stepsCount || data.stepsCount <= 0) {
      errs.stepsCount = "Steps must be greater than 0";
    }

    return errs;
  };

  // ✅ FIX 2: Handle input + clear errors
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  // ✅ FIX 3: Proper submission lifecycle
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validate(form);
    setErrors(errs);

    // Stop if validation fails
    if (Object.keys(errs).length > 0) return;

    try {
      setLoading(true); // FIX: before API call
      setServerError("");

      await api.submitBug(form);

      setForm(EMPTY_FORM); // FIX: reset form
    } catch (err) {
      // FIX: handle server errors
      if (err.field) {
        setErrors({ [err.field]: err.message });
      } else {
        setServerError("Something went wrong");
      }
    } finally {
      setLoading(false); // FIX: always stop loading
    }
  };

  return (
    <div className="container">
      <h1>TrackFlow Bug Reporter</h1>

      {serverError && <p className="error">{serverError}</p>}

      <form onSubmit={handleSubmit}>
        {/* TITLE */}
        <div>
          <input
            type="text"
            name="title"
            placeholder="Bug Title"
            value={form.title}
            onChange={handleChange}
            className={errors.title ? "error-border" : ""}
          />
          {errors.title && <p className="error">{errors.title}</p>}
        </div>

        {/* DESCRIPTION */}
        <div>
          <textarea
            name="description"
            placeholder="Bug Description"
            value={form.description}
            onChange={handleChange}
            className={errors.description ? "error-border" : ""}
          />
          {errors.description && (
            <p className="error">{errors.description}</p>
          )}
        </div>

        {/* STEPS COUNT */}
        <div>
          <input
            type="number"
            name="stepsCount"
            placeholder="Steps Count"
            value={form.stepsCount}
            onChange={handleChange}
            className={errors.stepsCount ? "error-border" : ""}
          />
          {errors.stepsCount && (
            <p className="error">{errors.stepsCount}</p>
          )}
        </div>

        {/* BUTTON */}
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}