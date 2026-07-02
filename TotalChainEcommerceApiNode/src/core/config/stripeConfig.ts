import dotenv from "dotenv";
dotenv.config();

const getRequiredEnvVar = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required in .env file`);
  }
  return value;
};

export const stripeConfig = {
  secretKey: getRequiredEnvVar("STRIPE_SECRET_KEY"),
  publishableKey: getRequiredEnvVar("STRIPE_PUBLISHABLE_KEY"),
  successUrl:
    process.env.STRIPE_SUCCESS_URL || "http://localhost:3000/payment/success",
  cancelUrl:
    process.env.STRIPE_CANCEL_URL || "http://localhost:3000/payment/cancel",
};
