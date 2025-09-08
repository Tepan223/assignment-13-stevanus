'use client'
import React from "react";
import { Form, Input, Select, DatePicker, Radio, Button, message } from "antd";

const { Option } = Select;
const { TextArea } = Input;

function FormInput() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Form Values:", values);
    message.success("Form submitted successfully!");
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto" }}>
      <h2>Ant Design Form Example</h2>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
      >
        <Form.Item
          label="Username"
          name="username"
          rules={[{ required: true, message: "Please enter your username!" }]}
        >
          <Input placeholder="Enter username" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please enter your password!" }]}
        >
          <Input.Password placeholder="Enter password" />
        </Form.Item>

        <Form.Item label="Bio" name="bio">
          <TextArea rows={3} placeholder="Tell us about yourself (optional)" />
        </Form.Item>

        <Form.Item
          label="Gender"
          name="gender"
          rules={[{ required: true, message: "Please select your gender!" }]}
        >
          <Select placeholder="Select gender">
            <Option value="Male">Male</Option>
            <Option value="Female">Female</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Birthday"
          name="birthday"
          rules={[{ required: true, message: "Please pick your birthday!" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item label="Subscribe Newsletter" name="subscribe">
          <Radio.Group>
            <Radio value="Yes">Yes</Radio>
            <Radio value="No">No</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default FormInput;
