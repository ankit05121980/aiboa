"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, MailCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center lg:text-left"
          >
            <div className="bg-success/15 text-success mx-auto grid size-14 place-items-center rounded-2xl lg:mx-0">
              <MailCheck className="size-7" />
            </div>
            <h1 className="mt-6 text-2xl font-bold tracking-tight">Check your inbox</h1>
            <p className="text-muted-foreground mt-2 text-sm">
              We&apos;ve sent a password reset link to{" "}
              <span className="text-foreground font-medium">
                {email || "your email"}
              </span>
              . The link expires in 30 minutes.
            </p>
            <Button variant="secondary" className="mt-8 w-full" asChild>
              <Link href="/login">
                <ArrowLeft className="size-4" /> Back to sign in
              </Link>
            </Button>
            <button
              onClick={() => setSent(false)}
              className="text-muted-foreground hover:text-foreground mt-4 w-full text-sm"
            >
              Didn&apos;t get it? Resend email
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="space-y-2 text-center lg:text-left">
              <h1 className="text-2xl font-bold tracking-tight">Reset your password</h1>
              <p className="text-muted-foreground text-sm">
                Enter your email and we&apos;ll send you a reset link.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Sending link…
                  </>
                ) : (
                  "Send reset link"
                )}
              </Button>
            </form>

            <Link
              href="/login"
              className="text-muted-foreground hover:text-foreground mt-6 flex items-center justify-center gap-1.5 text-sm font-medium"
            >
              <ArrowLeft className="size-4" /> Back to sign in
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
