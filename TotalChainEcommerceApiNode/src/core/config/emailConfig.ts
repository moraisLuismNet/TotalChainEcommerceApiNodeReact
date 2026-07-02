import dotenv from "dotenv";

dotenv.config();

const getRequiredEnvVar = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required in .env file`);
  }
  return value;
};

export interface EmailConfiguration {
  FromEmail: string;
  FromName: string;
  BrevoApiKey: string;
  AdminEmail: string;
}

export const emailConfig: EmailConfiguration = {
  FromEmail: getRequiredEnvVar("EMAIL_FROM_EMAIL"),
  FromName: getRequiredEnvVar("EMAIL_FROM_NAME"),
  BrevoApiKey: getRequiredEnvVar("EMAIL_BREVO_API_KEY"),
  AdminEmail: getRequiredEnvVar("EMAIL_ADMIN_EMAIL"),
};

export interface EmailSettings {
  FromEmail: string;
  FromName: string;
  BrevoApiKey: string;
}
