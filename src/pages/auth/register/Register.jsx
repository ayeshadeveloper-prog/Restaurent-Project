import { Button, ConfigProvider, Form, Input, message } from "antd"
import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons"
import { Link,useNavigate } from "react-router-dom"
import axois from "axios"
const Register = () => {

    const navigate = useNavigate();

    const submit = async (values) => {
        // show alert of all values 
        // alert(`Full Name: ${values.fullName}\nEmail ${values.email}\nPassword ${values.password}\nConfirm Password ${values.confirmPassword}`);
        

        const userData = {
            'userName': values.fullName,
            'email': values.email,
            'password': values.password
        }
        // console.log(userData);

        try {

            const URL = "http://localhost:4000/auth/signup";

            await axois.post(URL,userData);

            message.success("You are registered successfully!");

            navigate("/auth/login")

            
        } catch (error) {
            alert(error);
        }
        finally{
            
        }

        
        
    }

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
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-700">Join FoodVilla</p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
                    <p className="mt-3 text-slate-500">A few details and you’re ready to explore.</p>

                    <Form
                        layout="vertical"
                        requiredMark={false}
                        onFinish={submit}
                        className="mt-7"
                    >
                        <Form.Item
                            label={<span className="font-medium text-slate-700">Full name</span>}
                            name="fullName"
                            rules={[
                                { required: true, message: "Please enter your full name." },
                                { min: 2, message: "Your name must be at least 2 characters." },
                            ]}
                        >
                            <Input
                                size="large"
                                prefix={<UserOutlined className="mr-1 text-slate-400" />}
                                placeholder="Your full name"
                                autoComplete="name"
                            />
                        </Form.Item>
                        <Form.Item
                            label={<span className="font-medium text-slate-700">Email address</span>}
                            name="email"
                            rules={[
                                { required: true, message: "Please enter your email address." },
                                { type: "email", message: "Please enter a valid email address." },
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
                            label={<span className="font-medium text-slate-700">Password</span>}
                            name="password"
                            rules={[
                                { required: true, message: "Please create a password." },
                                { min: 8, message: "Use at least 8 characters." },
                            ]}
                        >
                            <Input.Password
                                size="large"
                                prefix={<LockOutlined className="mr-1 text-slate-400" />}
                                placeholder="At least 8 characters"
                                autoComplete="new-password"
                            />
                        </Form.Item>
                        <Form.Item
                            label={<span className="font-medium text-slate-700">Confirm password</span>}
                            name="confirmPassword"
                            dependencies={["password"]}
                            rules={[
                                { required: true, message: "Please confirm your password." },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (!value || getFieldValue("password") === value) {
                                            return Promise.resolve()
                                        }
                                        return Promise.reject(new Error("The passwords do not match."))
                                    },
                                }),
                            ]}
                        >
                            <Input.Password
                                size="large"
                                prefix={<LockOutlined className="mr-1 text-slate-400" />}
                                placeholder="Re-enter your password"
                                autoComplete="new-password"
                            />
                        </Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            size="large"
                            block
                            className="mt-1 h-12 font-semibold"
                        >
                            Create Account
                        </Button>
                    </Form>

                    <p className="mt-6 text-center text-sm text-slate-500">
                        Already have an account?{" "}
                        <Link to="/auth/login" className="font-semibold text-green-700 transition hover:text-green-800">
                            Sign in
                        </Link>
                    </p>
                </section>
            </main>
        </ConfigProvider>
    );
}

export default Register
