import joi from 'joi';

const emailValidate = joi.string().trim().email().max(100).required().messages({
  'string.empty': 'Email Address cannot be empty.',
  'string.email': 'Please enter valid email address.',
  'string.max': 'Email address should not be accept greater than 100 characters.',
  'any.required': 'Email address is required.'
});

const passwordValidate = joi.string().trim().min(5).max(20).required().messages({
  'string.empty': 'Password cannot be empty.',
  'string.min': 'Password should not be accept less than 5 characters.',
  'string.max': 'Password should not be accept greater than 20 characters.',
  'any.required': 'Password is required.'
})

export const registrationValidation = joi.object().keys({
  email: emailValidate,
  password: passwordValidate,
  role: joi.string().trim()
})

export const loginValidation = joi.object().keys({
  email: emailValidate,
  password: passwordValidate
})
