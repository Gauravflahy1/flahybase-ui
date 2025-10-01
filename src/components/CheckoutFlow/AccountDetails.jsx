'use client';
import React from 'react';
import { Row, Col, Input, Select, DatePicker } from 'antd';
import { UserOutlined, PhoneOutlined, MailOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Option } = Select;

const AccountDetails = ({ formik }) => (
  <div>
    <h2>Create Account</h2>
    <Row gutter={16}>
      <Col span={12}>
        <Input
          placeholder="First Name"
          prefix={<UserOutlined />}
          name="first_name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.first_name}
        />
        {formik.touched.first_name && formik.errors.first_name && (
          <div style={{ color: 'red' }}>{formik.errors.first_name}</div>
        )}
      </Col>
      <Col span={12}>
        <Input
          placeholder="Last Name"
          prefix={<UserOutlined />}
          name="last_name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.last_name}
        />
        {formik.touched.last_name && formik.errors.last_name && (
          <div style={{ color: 'red' }}>{formik.errors.last_name}</div>
        )}
      </Col>
    </Row>

    <div style={{ marginTop: 16 }}>
      <Input
        placeholder="Phone"
        prefix={<PhoneOutlined />}
        name="contact"
        onChange={(e) => {
          const onlyNums = e.target.value.replace(/[^0-9]/g, '');
          formik.setFieldValue('contact', onlyNums);
        }}
        onBlur={formik.handleBlur}
        value={formik.values.contact}
      />
      {formik.touched.contact && formik.errors.contact && (
        <div style={{ color: 'red' }}>{formik.errors.contact}</div>
      )}
    </div>

    <div style={{ marginTop: 16 }}>
      <Select
        placeholder="Select Gender"
        name="gender"
        onChange={(value) => formik.setFieldValue('gender', value)}
        value={formik.values.gender}
        style={{ width: '100%' }}
      >

        <Option value="" disabled>Select Gender</Option>
        <Option value="male">Male</Option>
        <Option value="female">Female</Option>
        <Option value="other">Other</Option>
      </Select>
      {formik.touched.gender && formik.errors.gender && (
        <div style={{ color: 'red' }}>{formik.errors.gender}</div>
      )}
    </div>

    <div style={{ marginTop: 16 }}>
      <Input
        placeholder="Email"
        prefix={<MailOutlined />}
        name="email"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {formik.touched.email && formik.errors.email && (
        <div style={{ color: 'red' }}>{formik.errors.email}</div>
      )}
    </div>

    <div style={{ marginTop: 16 }}>
      <DatePicker
        placeholder="Date of Birth"
        style={{ width: '100%' }}
        format="DD-MM-YYYY"
        value={formik.values.date_of_birth ? moment(formik.values.date_of_birth) : null}
        onChange={(date) => formik.setFieldValue('date_of_birth', date)}
      />
      {formik.touched.date_of_birth && formik.errors.date_of_birth && (
        <div style={{ color: 'red' }}>{formik.errors.date_of_birth}</div>
      )}
    </div>
  </div>
);

export default AccountDetails;
