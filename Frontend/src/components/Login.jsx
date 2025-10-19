import React, { useState } from "react";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form"


const Login = () => {
   const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

    const onSubmit = (data) => console.log(data)
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-800 dark:to-gray-900 shadow-2xl rounded-2xl">
          <form method="dialog" >
            {/* Close Button */}
              <Link
    to="/"
    onClick={() => document.getElementById("my_modal_3").close()}
    className="text-white hover:bg-white/10 btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
  >
    ✕
  </Link>
          </form>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex justify-center items-center gap-2 mb-2">
              <LogIn className="text-indigo-600 dark:text-indigo-400" size={28} />
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">Welcome Back</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Login to continue your journey 🚀
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                className="input input-bordered w-full rounded-lg bg-white dark:bg-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500"
                {...register("email", { required: true })}
              />
               <br />
              {errors.email && <span className="text-sm text-red-500">This field is required</span>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="input input-bordered w-full rounded-lg bg-white dark:bg-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 pr-10"
                  {...register("password", { required: true })}
                />
                 <br /> 
                {errors.password && <span className="text-sm text-red-500">This field is required</span>}
                <span
                  className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <input type="checkbox" className="checkbox checkbox-sm" />
                Remember me
              </label>
              <a href="#" className="text-indigo-600 dark:text-indigo-400 text-sm hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 transition-all rounded-lg shadow-md border-none"
            >
              <LogIn size={18} />
              Login
            </button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Don’t have an account?{" "}

          <Link to="/signup" className="text-indigo-600 dark:text-indigo-400 hover:underline">
          Sign up
          </Link>{" "}

          </p>
        </div>
      </dialog>
    </div>
  );
};

export default Login;
