import React from "react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../context/useShop";
import { Card, Button, Divider, Form, Input, message } from "antd";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useShop();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const [form] = Form.useForm();

  const onFinish = () => {
    if (cart.length === 0) {
      message.warning("Your cart is empty");
      return;
    }

    // You could send 'values' (name, address, phone) to your backend here

    clearCart(); // ✅ clears context + navbar + localStorage
    message.success("Order placed successfully!");
    navigate("/"); // Redirect after successful order
  };

  return (
    <div style={{ padding: "2rem", maxWidth: 1000, margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Checkout</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {/* Delivery Address */}
        <Card title="Delivery Address">
          <Form form={form} layout="vertical" onFinish={onFinish}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: "Enter your full name" }]}
            >
              <Input placeholder="John Doe" />
            </Form.Item>

            <Form.Item
              name="address"
              label="Address"
              rules={[
                { required: true, message: "Enter your delivery address" },
              ]}
            >
              <Input.TextArea rows={3} placeholder="Street, City, ZIP" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Phone"
              rules={[
                { required: true, message: "Enter your phone number" },
                {
                  pattern: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit number",
                },
              ]}
            >
              <Input placeholder="1234567890" />
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              Place Order
            </Button>
          </Form>
        </Card>

        {/* Order Summary */}
        <Card title="Order Summary">
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <p key={item.id}>
                  {item.name} × {item.qty} — ₹{item.price * item.qty}
                </p>
              ))}
              <Divider />
              <h3>Total: ₹{total}</h3>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
