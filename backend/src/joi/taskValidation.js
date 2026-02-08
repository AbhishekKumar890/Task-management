import joi from 'joi';

const titleValidate = joi.string().trim().required().messages({
  'string.empty': 'Title cannot be empty.',
  'any.required': 'Title is required.'
});

const descriptionValidate = joi.string().trim().required().messages({
  'string.empty': 'Description cannot be empty.',
  'any.required': 'Description is required.'
});

const stageIdValidate = joi.string().trim().required().messages({
  'string.empty': 'StageId cannot be empty.',
  'any.required': 'StageId is required.'
});

const assignToValidate = joi.string().trim().required().messages({
  'string.empty': 'assignedTo cannot be empty.',
  'any.required': 'assignedTo is required.'
});

export const createTaskValidation = joi.object().keys({
  title: titleValidate,
  description: descriptionValidate,
  stageId: stageIdValidate,
  assignedTo: assignToValidate
})

export const validateStageId = joi.object().keys({
  stageId: stageIdValidate
})
