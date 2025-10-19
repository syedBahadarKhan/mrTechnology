import React, { useState } from "react";
import { UserPlus, Eye, EyeOff, Mail, Lock, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Login from "./login";
import { useForm } from "react-hook-form"

const Signup = () => {
     const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm();
  
      const onSubmit = (data) => console.log(data)
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
   const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-100 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl transform transition-all duration-300 hover:scale-[1.01]">
      

      {/* cancelation Button */}
         <button
        onClick={() => navigate("/")}
        className="absolute top-6 right-6 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 p-2 rounded-full shadow-md transition-all duration-300"
        title="Close"
      >
        <X size={20} />
      </button>
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full shadow-lg">
              <UserPlus size={28} className="text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Create an Account
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
            Join us today and start your journey 🚀
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6" method="dialog"  onSubmit={handleSubmit(onSubmit)}>
          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Full Name
            </label>
            <div className="relative">
              <UserPlus className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="John Doe"
                className="input input-bordered w-full pl-10 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500"
                 {...register("fullname", { required: true })}
              />
               <br />
              {errors.fullname && <span className="text-sm text-red-500">This field is required</span>}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                placeholder="example@email.com"
                className="input input-bordered w-full pl-10 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500"
                {...register("email", { required: true })}
              />
              <br />
               {errors.email && <span className="text-sm text-red-500">This field is required</span>}
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="input input-bordered w-full pl-10 pr-10 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500"
                {...register("password", { required: true })}
              />
              <br />
               {errors.password && <span className="text-sm text-red-500">This field is required</span>}
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 cursor-pointer text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                className="input input-bordered w-full pl-10 pr-10 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500"
              />
              <span
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-3 cursor-pointer text-gray-500"
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </span>
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
            <input type="checkbox" className="checkbox checkbox-sm accent-indigo-500" />
            <p>
              I agree to the{" "}
              <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                Terms & Conditions
              </a>
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 shadow-md transition-all duration-300"
          >
            <div className="flex items-center justify-center gap-2">
              <UserPlus size={20} />
              Sign Up
            </div>
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
              <button
            className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
            onClick={() => document.getElementById("my_modal_3").showModal()

            }
          >
            Login
          </button>
          <Login/> 
          
        </p>
      </div>
    </div>
  );
};

export default Signup;

