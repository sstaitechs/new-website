"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // TODO: Add your login logic here
    setTimeout(() => {
      setLoading(false);
      // setError("Invalid credentials"); // Uncomment for error demo
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background to-muted px-2">
      <div className="max-w-md w-full bg-card rounded-2xl shadow-xl p-8 flex flex-col gap-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">AI CRM Platform</h1>
          <p className="text-muted-foreground mb-6">Intelligent customer relationship management</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
          <p className="text-muted-foreground mb-6">Enter your credentials to access your account</p>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <label className="block font-semibold mb-1">Email</label>
              <Input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="bg-muted"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Password</label>
              <Input
                type="password"
                placeholder="********"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                className="bg-muted"
              />
            </div>
            <div className="flex justify-end mb-2">
              <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
            </div>
            {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-border" />
            <span className="mx-2 text-muted-foreground text-xs">OR CONTINUE WITH</span>
            <div className="flex-grow h-px bg-border" />
          </div>
          <Button variant="outline" className="w-full flex items-center justify-center gap-2">
            <FcGoogle size={20} /> Sign in with Google
          </Button>
        </div>
        <div className="text-center text-sm text-muted-foreground">
          Don't have an account? <a href="#" className="text-primary hover:underline">Sign up</a>
        </div>
      </div>
    </div>
  );
}
