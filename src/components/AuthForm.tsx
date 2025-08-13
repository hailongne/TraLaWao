import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AuthContext } from "../contexts/AuthContext";
import { User } from "../interfaces/User";
import { Header } from "./Header/Header";
import Footer from "./Footer/Footer";

type Props = {
  isLogin?: boolean;
};

const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6).max(255),
});

const AuthForm = ({ isLogin }: Props) => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<User>({ resolver: zodResolver(userSchema) });

  const { onSubmit } = useContext(AuthContext);

  return (
    <>
      <Header />
      <form onSubmit={handleSubmit((user) => onSubmit(user, isLogin))}>
        <h1 className="text-center text-black">
          {isLogin ? "Đăng Nhập" : "Đăng Ký"}
        </h1>
        <p className="text-info text-center">
          Hãy đăng ký hoặc đăng nhập tài khoản để có thể mua hàng
        </p>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            {...register("email", { required: true })}
          />
          {errors.email && (
            <span className="text-danger">{errors.email.message}</span>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            password
          </label>
          <input
            type="password"
            className="form-control"
            {...register("password", { required: true })}
          />
          {errors.password && (
            <span className="text-danger">{errors.password.message}</span>
          )}
        </div>
        <div className="mb-3">
          <button type="submit" className="btn btn-info w-100">
            {isLogin ? "Login" : "Register"}
          </button>
        </div>
      </form>
      <Footer />
    </>
  );
};

export default AuthForm;
