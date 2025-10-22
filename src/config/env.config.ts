import "dotenv/config";
import z from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().min(0).max(65535),
  DATABASE_URL: z.url(),
  JWT_SECRET: z.string().min(32),
});

const { success, error, data } = envSchema.safeParse(process.env);
if (!success) {
  console.log("error:",z.flattenError(error));
  throw new Error("Validation failed");
}

export const envConfig = data;
