'use client';
import React from 'react';
import { Row, Col, Input, Select, DatePicker } from 'antd';
import moment from 'moment';
import { isValidNumber } from '@/utils/regex';
import { DownOutlined } from "@ant-design/icons";
import { gender } from '@/utils/constants';

const { Option } = Select;

const labelStyle = { fontWeight: '500', display: 'block', marginBottom: 4 };

const AccountDetails = ({ formik }) => (
  <div className='order-account-form font-montserrat'>
    <Row gutter={16}>
      <Col xs={24} sm={12}>
        <label style={labelStyle}>First Name</label>
        <Input
          placeholder="First Name"
          name="first_name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.first_name}
        />
        {formik.touched.first_name && formik.errors.first_name && (
          <div style={{ color: 'red', fontSize: "14px", fontWeight: 400, fontFamily: "montserrat" }}>{formik.errors.first_name}</div>
        )}
      </Col>

      <Col xs={24} sm={12}>
        <label style={labelStyle}>Last Name</label>
        <Input
          placeholder="Last Name"
          name="last_name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.last_name}
        />
        {formik.touched.last_name && formik.errors.last_name && (
          <div style={{ color: 'red', fontSize: "14px", fontWeight: 400, fontFamily: "montserrat" }}>{formik.errors.last_name}</div>
        )}
      </Col>
    </Row>

    <Row gutter={16}>
      <Col xs={24} sm={12} style={{ marginTop: 16 }}>
        <label style={labelStyle}>Phone Number</label>
        <Input
          placeholder="Phone"
          name="contact"
          onInput={(e) => {
            e.target.value = e.target.value
              .replace(isValidNumber, "")
              .slice(0, 10);
          }}
          onChange={(e) => {
            const onlyNums = e.target.value.replace(/[^0-9]/g, '');
            formik.setFieldValue('contact', onlyNums);
          }}
          onBlur={formik.handleBlur}
          value={formik.values.contact}
        />
        {formik.touched.contact && formik.errors.contact && (
          <div style={{ color: 'red', fontSize: "14px", fontWeight: 400, fontFamily: "montserrat" }}>{formik.errors.contact}</div>
        )}
      </Col>

      <Col xs={24} sm={12} style={{ marginTop: 16 }}>
        <label style={labelStyle}>Gender</label>

        <div className="custom-select-wrapper">
          <Select
            placeholder="Select Gender"
            name="gender"
            onChange={(value) => formik.setFieldValue("gender", value)}
            value={formik.values.gender}
            className="custom-ant-select"
            style={{ width: "100%" }}
            suffixIcon={null} // hide AntD default arrow
          >
            <Option value="" disabled>
              Select Gender
            </Option>
            {gender.map((item) => (
              <Option key={item.value} value={item.value}>
                {item.label}
              </Option>
            ))}
          </Select>

          {/* custom icon */}
          <DownOutlined className="custom-dropdown-icon" />
        </div>

        {formik.touched.gender && formik.errors.gender && (
          <div
            style={{
              color: "red",
              fontSize: "14px",
              fontWeight: 400,
              fontFamily: "montserrat",
              paddingTop: "15px",
            }}
          >
            {formik.errors.gender}
          </div>
        )}
      </Col>


    </Row>



    <div className='sm:!mt-[16px] !mt-[35px]'>
      <label style={labelStyle}>Email Address</label>
      <Input
        placeholder="Email"
        name="email"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {formik.touched.email && formik.errors.email && (
        <div style={{ color: 'red', fontSize: "14px", fontWeight: 400, fontFamily: "montserrat" }}>{formik.errors.email}</div>
      )}
    </div>

    <div style={{ marginTop: 16 }}>
      <label style={labelStyle}>Date of Birth</label>
      <input
        type="date"
        name="date_of_birth"
        value={formik.values.date_of_birth}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        max={moment().format('YYYY-MM-DD')}
        style={{
          width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #d9d9d9', boxSizing: 'border-box',
          appearance: 'none',
          WebkitAppearance: 'none'
        }}
      />
      {formik.touched.date_of_birth && formik.errors.date_of_birth && (
        <div style={{ color: 'red', fontSize: "14px", fontWeight: 400, fontFamily: "montserrat" }}>{formik.errors.date_of_birth}</div>
      )}
    </div>
  </div>
);

export default AccountDetails;
