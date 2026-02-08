import joi from 'joi';

const nameValidate = joi.string().trim().required().messages({
  'string.empty': 'Name cannot be empty.',
  'any.required': 'Name is required.'
});


export const createStageValidation = joi.object().keys({
  name: nameValidate,
  order: joi.number()
})
