export const successResponse = (data, message = "Success") => ({
  success: true,
  message,
  data,
});

export const errorResponse = (message, code = 400) => ({
  success: false,
  message,
  code,
});
