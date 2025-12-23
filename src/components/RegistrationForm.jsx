import React, { useReducer } from "react";

const initialState = {
  formData: {
    name: "",
    email: "",
    username: "",
    password: "",
  },
  currentStep: 1,
  isSubmitted: false,
  errors: {},
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
        errors: {
          ...state.errors,
          [action.field]: "", // clear error when user types
        },
      };
    case "NEXT_STEP":
      return { ...state, currentStep: Math.min(state.currentStep + 1, 3) };
    case "PREVIOUS_STEP":
      return { ...state, currentStep: Math.max(state.currentStep - 1, 1) };
    case "SUBMIT_FORM":
      return { ...state, isSubmitted: true };
    case "RESET_FORM":
      return initialState;
    case "SET_ERRORS":
      return { ...state, errors: action.errors || {} };
    default:
      return state;
  }
}

const RegistrationForm = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { formData, currentStep, isSubmitted, errors } = state;

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  const validateStep = () => {
    const newErrors = {};
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
    }
    if (currentStep === 2) {
      if (!formData.username.trim()) newErrors.username = "Username is required";
      if (!formData.password.trim()) newErrors.password = "Password is required";
    }
    dispatch({ type: "SET_ERRORS", errors: newErrors });
    return Object.keys(newErrors).length === 0;
  };

  const goNext = () => {
    if (validateStep()) dispatch({ type: "NEXT_STEP" });
  };

  const goBack = () => dispatch({ type: "PREVIOUS_STEP" });

  const handleSubmit = () => {
    if (validateStep()) dispatch({ type: "SUBMIT_FORM" });
  };

  if (isSubmitted) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Form submitted successfully ✅</h2>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Reset form
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, maxWidth: 480 }}>
      <h2>Step {currentStep} of 3</h2>

      {currentStep === 1 && (
        <div>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{ display: "block", marginBottom: 8, width: "100%" }}
            />
          </label>
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{ display: "block", marginBottom: 8, width: "100%" }}
            />
          </label>
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

          <button onClick={goNext}>Next</button>
        </div>
      )}

      {currentStep === 2 && (
        <div>
          <label>
            Username
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              style={{ display: "block", marginBottom: 8, width: "100%" }}
            />
          </label>
          {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}

          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              style={{ display: "block", marginBottom: 8, width: "100%" }}
            />
          </label>
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

          <button onClick={goBack} style={{ marginRight: 8 }}>Back</button>
          <button onClick={goNext}>Next</button>
        </div>
      )}

      {currentStep === 3 && (
        <div>
          <h3>Review your details</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Username:</strong> {formData.username}</p>
          <p><strong>Password:</strong> {formData.password}</p>

          <button onClick={goBack} style={{ marginRight: 8 }}>Back</button>
          <button onClick={handleSubmit}>Submit</button>
        </div>
      )}
    </div>
  );
};

export default RegistrationForm;
