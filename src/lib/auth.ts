import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { emailOTP } from "better-auth/plugins";
import { Resend } from "resend";

import { prisma } from "./prisma";

const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.RESEND_FROM_EMAIL;
const formattedFromEmail = fromEmail?.includes("<")
  ? fromEmail
  : `Calories AI <${fromEmail}>`;

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: false,
  },
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        if (!formattedFromEmail) {
          throw new Error("Missing RESEND_FROM_EMAIL");
        }

        try {
          await resend.emails.send({
            from: formattedFromEmail,
            to: email,
            subject:
              type === "sign-in" ? "Sign in to your account" : "Verify your email",
            html: `<p>Your verification code is: <strong>${otp}</strong></p><p>This code will expire in 5 minutes.</p>`,
            text: `Your verification code is: ${otp}`,
          });
        } catch (error) {
          console.error("Failed to send verification email", error);
          throw error;
        }
      },
      otpLength: 6,
      expiresIn: 300,
    }),
  ],
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.BETTER_AUTH_URL!,
});
