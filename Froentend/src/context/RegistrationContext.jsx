import { createContext, useContext, useState, useEffect } from "react";

const RegistrationContext = createContext();

export const RegistrationProvider = ({ children }) => {
  // Registration form data
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    dateOfBirth: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    newsletter: false,
    notifications: true,
    preferences: [],
  });

  // Authentication data
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(null);

  // Registration form state
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Load token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("authToken");
    const savedUser = localStorage.getItem("user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  // Authentication functions
  function login(userData) {
    const token = userData.token || "mock-token-" + Date.now();
    setUser(userData);
    setToken(token);
    setIsAuthenticated(true);
    localStorage.setItem("authToken", token);
    localStorage.setItem("user", JSON.stringify(userData));
  }

  function logout() {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    resetWorkflow();
  }

  function updateField(field, value) {
    let newData = { ...data };
    newData[field] = value;
    setData(newData);
  }

  function nextStep() {
    setStep(step + 1);
  }

  function previousStep() {
    if (step > 1) {
      setStep(step - 1);
    }
  }

  function resetWorkflow() {
    setData({
      firstName: "",
      lastName: "",
      email: "",
      dateOfBirth: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      newsletter: false,
      notifications: true,
      preferences: [],
    });
    setStep(1);
    setErrors({});
  }

  let value = {
    // Registration form
    data: data,
    updateField: updateField,
    step: step,
    nextStep: nextStep,
    previousStep: previousStep,
    errors: errors,
    setErrors: setErrors,
    submitting: submitting,
    setSubmitting: setSubmitting,
    resetWorkflow: resetWorkflow,
    // Authentication
    user: user,
    token: token,
    isAuthenticated: isAuthenticated,
    login: login,
    logout: logout,
  };

  return (
    <RegistrationContext.Provider value={value}>
      {children}
    </RegistrationContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useRegistration() {
  let context = useContext(RegistrationContext);
  return context;
}
