const { check, validationResult } = require("express-validator");

exports.registerValidation = () => [
  check("name", "Name is required").not().isEmpty(),
  check("email", "Enter a valid Email").isEmail(),
  check("password", "length of password between 6 and 15 car").isLength({
    min: 6,
    max: 15,
  }),
];
exports.loginValidation = () => [
  check("email", "Enter a valid Email").isEmail(),
  check("password", "too short!!!").isLength({
    min: 6,
    max: 15,
  }),
];

exports.validation = (req, res, next) => {
  const errors = validationResult(req);
  errors.isEmpty() ? next() : res.status(400).json({ errors: errors.array() });
};
