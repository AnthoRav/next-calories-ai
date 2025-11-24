"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { authClient } from "@/lib/auth-client";

type Step = "email" | "otp";

export default function SignInPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSendCode = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setError("Enter a valid email address to receive your code.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setInfo("");

    try {
      await authClient.emailOtp.sendVerificationOtp({
        email,
        type: "sign-in",
      });
      setStep("otp");
      setInfo("Verification code sent. Check your inbox (and spam folder).");
    } catch {
      setError("Failed to send the verification code. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyCode = async (nextOtp?: string) => {
    const code = nextOtp ?? otp;
    if (code.length !== 6) return;

    setIsSubmitting(true);
    setError("");
    setInfo("");

    try {
      await authClient.signIn.emailOtp({
        email,
        otp: code,
      });
      router.push("/account");
    } catch {
      setError("Invalid or expired code. Please try again.");
      setOtp("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="space-y-2 text-center">
            <CardTitle className="text-2xl">Sign in to Calories AI</CardTitle>
            <CardDescription>
              Capture meals, review AI estimates, and audit your macros daily.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === "email" ? (
              <form onSubmit={handleSendCode} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    inputMode="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    disabled={isSubmitting}
                  />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                {info && <p className="text-sm text-muted-foreground">{info}</p>}
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Code"}
                </Button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="space-y-2 text-center">
                  <p className="text-sm text-muted-foreground">
                    Enter the 6-digit code sent to
                  </p>
                  <p className="font-medium">{email}</p>
                </div>
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                  onComplete={(code: string) => handleVerifyCode(code)}
                  disabled={isSubmitting}
                  className="flex justify-center"
                >
                  <InputOTPGroup className="flex justify-center gap-2">
                    {Array.from({ length: 6 }).map((_, index) => (
                      <InputOTPSlot key={index} index={index} />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
                {error && <p className="text-sm text-destructive text-center">{error}</p>}
                {info && <p className="text-sm text-muted-foreground text-center">{info}</p>}
                <div className="space-y-3">
                  <Button
                    className="w-full"
                    disabled={isSubmitting || otp.length !== 6}
                    onClick={() => handleVerifyCode()}
                  >
                    {isSubmitting ? "Verifying..." : "Verify & Continue"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    disabled={isSubmitting}
                    onClick={() => {
                      setStep("email");
                      setOtp("");
                      setInfo("");
                      setError("");
                    }}
                  >
                    Use a different email
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
