import { Button, ConfigProvider, Form, Input, message } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import axois from "axios";

const Login = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    // alert(`Email: ${values.email}\nPassword: ${values.password}`);

    const credentials = {
      email: values.email,
      password: values.password,
    };

    // http request
    const URL = "http://localhost:4000/auth/signin";

    const response = await axois.post(URL, credentials);

    console.log(response);

    if (response.status == 200 && response.data.status == "success") {
      const { token, ...user } = response.data.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      message.success("Login successfully!");

      navigate("/");
    } 
    else if (response.data.status == 401) {
      message.error(response.data.msg);
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#16a34a",
          colorPrimaryHover: "#15803d",
          borderRadius: 10,
        },
      }}
    >
      <main className="flex min-h-screen items-center justify-center bg-[#0a1f3d] px-4 py-10 sm:px-6">
        <section className="w-full max-w-md rounded-3xl border border-white bg-white p-7 shadow-xl shadow-slate-900/10 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-700">
            Welcome back
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Sign in to your account
          </h1>
          <p className="mt-3 text-slate-500">
            Enter your details below to continue.
          </p>

          {/* 2. Attach onFinish={onFinish} to the Form */}
          <Form
            layout="vertical"
            requiredMark={false}
            onFinish={onFinish}
            className="mt-8"
          >
            <Form.Item
              label={
                <span className="font-medium text-slate-700">
                  Email address
                </span>
              }
              name="email"
              rules={[
                { required: true, message: "Please enter your email address." },
                {
                  type: "email",
                  message: "Please enter a valid email address.",
                },
              ]}
            >
              <Input
                size="large"
                prefix={<MailOutlined className="mr-1 text-slate-400" />}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="font-medium text-slate-700">Password</span>
              }
              name="password"
              rules={[
                { required: true, message: "Please enter your password." },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined className="mr-1 text-slate-400" />}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              className="mt-2 h-12 font-semibold"
            >
              Sign In
            </Button>
          </Form>

          <p className="mt-7 text-center text-sm text-slate-500">
            New to FoodVilla?{" "}
            <Link
              to="/auth/register"
              className="font-semibold text-green-700 transition hover:text-green-800"
            >
              Create an account
            </Link>
          </p>
        </section>
      </main>
    </ConfigProvider>
  );
};

export default Login;
