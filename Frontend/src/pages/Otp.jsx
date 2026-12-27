import { useForm } from "react-hook-form";
import InputField from "../components/Input";
import React, { useState } from "react";
import { ButtonDefault } from "../components/Button";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router";
import { Badge } from "@/components/ui/badge";
import axiosImplemetation from "@/axiosImplement";
import { toast } from "sonner";

export default function Otp() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const email = location.state?.email;
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [attemp, setAttemp] = useState(0);
  const [serverError, setServerError] = useState("");
  const submitOtp = async (data) => {
    try {
      setAttemp((prev) => prev + 1);
      if (attemp < 6) {
        setLoading(true);
        setServerError("");

        const response = await axiosImplemetation.post("otp/verify-otp", {
          email,
          otp: data.otp,
        });
        if (!email) {
          navigate("/register");
        }
        setAttemp(0);
        navigate("/");
        toast.success("otp verified sucessfully")
        return response.data.data;
      }
      setServerError("too much attemp try again later");
    } catch (error) {
      console.log("Otp :: error", error.response?.data || error.message);
        toast.error("otp verification failed")
      const responseMessage = error.response?.data?.message;

      setServerError(
        typeof responseMessage === "string"
          ? responseMessage
          : "OTP verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const resend=async function(){

    try {
      console.log(email)
      const response= await axios.post("/api/v1/user/resend-otp",{email})

      return response.data
    } catch (error) {
      console.log("error :: resendOtp",response.error?.data?.message || error.message)
      throw error
    }
  }
  return (
    <main className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <section className="w-full max-w-md rounded-2xl border bg-muted/30 p-6 shadow-xs sm:p-8">
        {/* Header */}
        <div className="space-y-3 border-b pb-6">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="secondary">VERIFICATION</Badge>
            <Link
              to="/register"
              className="text-xs font-medium text-muted-foreground hover:text-foreground hover:underline"
            >
              Change email
            </Link>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Verify your account
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Enter the 6-digit one-time code sent to your email to continue.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(submitOtp)} className="mt-6 space-y-5">
          <div className="space-y-1.5">
            <InputField
              id="otp"
              label="Otp"
              type="text"
              placeholder="Enter the otp"
              maxLength={6}
              className="tracking-[0.35em] text-center font-semibold"
              {...register("otp", {
                required: "otp is required",
                pattern: {
                  value: /^[0-9]{6}$/,
                  message: "OTP must be 6 digits",
                },
              })}
            />

            {errors?.otp && (
              <p className="text-xs font-medium text-destructive">
                {errors.otp.message}
              </p>
            )}
            {serverError && (
              <p className="text-xs font-medium text-destructive">
                {serverError}
              </p>
            )}
          </div>

          <ButtonDefault className="w-full" type="submit">
            {loading ? "Verifying..." : "verify"}
          </ButtonDefault>
        </form>

        {/* Footer Links */}
        <div className="mt-6 flex flex-col items-center gap-3 border-t pt-5 text-xs text-muted-foreground">
          <p>
            Didn&apos;t receive the code?{" "}
            <button
              type="button"
              className="font-medium text-foreground underline-offset-4 hover:underline"
              onClick={resend}
            >
              Resend OTP
            </button>
          </p>

          <Link to="/" className="hover:text-foreground hover:underline">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
