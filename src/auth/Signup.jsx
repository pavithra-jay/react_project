import { Form, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Signup() {
  const navigate = useNavigate();

  const onFinish = (values) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check for existing email
    const exists = users.find((u) => u.email === values.email);
    if (exists) {
      message.warning("Email already registered");
      return;
    }

    // Destructure confirmPassword but prefix with _ to satisfy ESLint
    const { confirmPassword: _confirmPassword, ...userData } = values;

    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    message.success("Account created successfully");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: "Enter your name" }]}
          >
            <Input placeholder="Your name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Enter email" },
              { type: "email", message: "Enter a valid email" }
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Enter password" },
              { min: 6, message: "Minimum 6 characters" }
            ]}
            hasFeedback
          >
            <Input.Password placeholder="Password" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={["password"]}
            hasFeedback
            rules={[
              { required: true, message: "Confirm your password" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error("Passwords do not match")
                  );
                }
              })
            ]}
          >
            <Input.Password placeholder="Confirm Password" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Sign Up
          </Button>
        </Form>

        <p className="link" onClick={() => navigate("/login")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}
