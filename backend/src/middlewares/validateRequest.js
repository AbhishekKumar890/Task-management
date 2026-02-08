import { HTTP_STATUS } from '../constants/statusCode.js';

export const validateBody = (bodySchema) => {
  return (req, res, next) => {
    try {
      const { error: bodyError, value } = bodySchema.validate(req.body);
      if (bodyError) throw new Error(bodyError.message);

      req.body = value;
      next();
    } catch (error) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ message: error.message });
    }
  }
}

export const validateParams = (paramSchema) => {
  return (req, res, next) => {
    try {
      const { error: paramError } = paramSchema.validate(req.params);
      if (paramError) throw new Error(paramError.message);
      next();
    }
    catch (error) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ message: error.message });
    }
  }
}

export const validateQuery = (querySchema) => {
  return (req, res, next) => {
    try {
      const { error: queryError } = querySchema.validate(req.query);
      if (queryError) throw new Error(queryError.message);
      next();
    }
    catch (error) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({ message: error.message });
    }
  }
}
