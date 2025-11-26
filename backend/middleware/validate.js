export const validate = (rules) => {
  return (req, res, next) => {
    for (const field in rules) {
      const { regex, message } = rules[field];
      console.log({ regex, message }, "==============line 5");

      if (!regex.test(req.body[field])) {
        return res.status(400).json({ error: message });
      }
    }
    next();
  };
};
