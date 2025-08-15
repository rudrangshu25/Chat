import React from 'react'
import { useState } from 'react';
import {useAuthStore}  from '../store/useAuthStore.js';
import { MessageSquare, Mail ,Lock, Eye, EyeOff, Loader2  } from 'lucide-react';
import AuthImagePattern from '../components/AuthImagePattern.jsx';
import { Link } from 'react-router-dom';


  

const LoginPage = () => {
 

  const[showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  }); 


  const {login , isLoggingIn} = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();

    login(formData);
  };



  return (
    <div className="min-h-screen bg-base-100 grid lg:grid-cols-2">
      {/*leftside*/}
      <div className="flex flex-col justify-center items-center p-6 sm:p-12 bg-base-100">
        <div className="w-full max-w-sm space-y-8">
          {/*logo*/}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div className="size-10 rounded-xl bg-primary/10 flex justify-center items-center group-hover:bg-primary/20 transition-colors">
                <MessageSquare className="size-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Login to your Account</h1>
              <p className="text-base-content/60">
              Login to your account to start exploring.
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Email</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Mail className="size-4 text-base-content/40" />
                </div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Enter your email"
                  className="input input-bordered w-full pl-10"
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Password</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <Lock className="size-4 text-base-content/40" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  placeholder="......"
                  className="input input-bordered w-full pl-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4 text-base-content/40" />
                  ) : (
                    <Eye className="size-4 text-base-content/40" />
                  )}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Loading...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </form>
          <div className="text-center">
            <p className="text-base-content/60">
              Don't have an account?{" "}
              <Link to={"/signup"} className=" link link-primary font-bold">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
      {/*rightside*/}
      <AuthImagePattern
        title="Join our community"
        subtitle=" Connect with friends and family"
      />
    </div>
  );
}

export default LoginPage;