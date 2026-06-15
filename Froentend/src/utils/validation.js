function validateStep1(data) {
  let errors = {};
  
  if (data.firstName === "") {
    errors.firstName = "First name required";
  }
  
  if (data.lastName === "") {
    errors.lastName = "Last name required";
  }
  
  if (!data.email.includes("@")) {
    errors.email = "Valid email required";
  }
  
  if (data.dateOfBirth === "") {
    errors.dateOfBirth = "Date required";
  }
  
  return errors;
}

function validateStep2(data) {
  let errors = {};
  
  if (data.phone === "") {
    errors.phone = "Phone required";
  }
  
  if (data.address === "") {
    errors.address = "Address required";
  }
  
  if (data.city === "") {
    errors.city = "City required";
  }
  
  if (data.state === "") {
    errors.state = "State required";
  }
  
  if (data.zipCode === "") {
    errors.zipCode = "Zip code required";
  }
  
  return errors;
}

function validateStep3(data) {
  let errors = {};
  
  if (data.preferences.length === 0) {
    errors.preferences = "Select at least one";
  }
  
  return errors;
}

async function submitForm(data) {
  const payload = {
    ...data,
    preferences: data.preferences.join(", "),
  };

  const response = await fetch("http://localhost:8000/api/registrations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Registration failed");
  }

  return result;
}

export { validateStep1, validateStep2, validateStep3, submitForm };
