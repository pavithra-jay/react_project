import { Form, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext_temp";
import "./auth.css";

export default function Login() {
  const auth = useAuth();
  const navigate = useNavigate();

  const onFinish = ({ email, password }) => {
    // ✅ ADMIN LOGIN CHECK
    if (
      email === "admin@organicmart.com" &&
      password === "admin123"
    ) {
      auth.login({
        email,
        role: "admin",
      });

      message.success("Admin login successful");
      navigate("/admin");
      return;
    }

    // ✅ USER LOGIN CHECK
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      message.error("Invalid email or password");
      return;
    }

    auth.login({
      ...user,
      role: "user",
    });

    message.success("Login successful");
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Password is required" },
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Login
          </Button>
        </Form>

        <p className="link" onClick={() => navigate("/signup")}>
          New user? Create account
        </p>
      </div>
    </div>
  );
}
