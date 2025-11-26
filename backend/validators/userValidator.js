export const userValidationRules = {
  name: {
    regex: /^[A-Za-z ]{3,30}$/,
    message:
      "Name must be 3–30 characters and contain only letters and spaces.",
  },

  email: {
    regex: /^[\w.-]+@[\w.-]+\.\w{2,}$/,
    message: "Invalid email format.",
  },

  dob: {
    regex: /^\d{4}-\d{2}-\d{2}$/,
    message: "DOB must be in YYYY-MM-DD format.",
  },
};
