import { Link } from "react-router"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Otp() {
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
            Enter the 6-digit one-time code sent to{" "}
            <span className="font-medium text-foreground">
              user@example.com
            </span>{" "}
            to continue.
          </p>
        </div>

        {/* OTP Form (UI only) */}
        <form className="mt-6 space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="otp-0"
              className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              One-Time Passcode
            </label>

            <div className="grid grid-cols-6 gap-2">
              <input
                id="otp-0"
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label="Digit 1"
                className="h-12 w-full rounded-lg border border-input bg-background text-center text-lg font-semibold shadow-xs transition-colors focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <input
                id="otp-1"
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label="Digit 2"
                className="h-12 w-full rounded-lg border border-input bg-background text-center text-lg font-semibold shadow-xs transition-colors focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <input
                id="otp-2"
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label="Digit 3"
                className="h-12 w-full rounded-lg border border-input bg-background text-center text-lg font-semibold shadow-xs transition-colors focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <input
                id="otp-3"
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label="Digit 4"
                className="h-12 w-full rounded-lg border border-input bg-background text-center text-lg font-semibold shadow-xs transition-colors focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <input
                id="otp-4"
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label="Digit 5"
                className="h-12 w-full rounded-lg border border-input bg-background text-center text-lg font-semibold shadow-xs transition-colors focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <input
                id="otp-5"
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label="Digit 6"
                className="h-12 w-full rounded-lg border border-input bg-background text-center text-lg font-semibold shadow-xs transition-colors focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full">
            Verify & Continue
          </Button>
        </form>

        {/* Footer Links */}
        <div className="mt-6 flex flex-col items-center gap-3 border-t pt-5 text-xs text-muted-foreground">
          <p>
            Didn&apos;t receive the code?{" "}
            <button
              type="button"
              className="font-medium text-foreground underline-offset-4 hover:underline"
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
  )
}