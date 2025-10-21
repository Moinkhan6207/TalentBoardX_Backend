// import { ZodError } from "zod";

// export const errorHandler = (err, req, res, next) => {
//   if (err instanceof ZodError) {
//     return res.status(400).json({
//       success: false,
//       message: "Validation failed",
//       errors: err.errors.map(e => ({
//         field: e.path.join("."),
//         message: e.message,
//       })),
//     });
//   }

//   console.error("Error:", err);
//   res.status(500).json({
//     success: false,
//     message: err.message || "Something went wrong!",
//   });
// };
