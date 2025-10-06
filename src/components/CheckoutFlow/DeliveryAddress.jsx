'use client';
import React from 'react';
import { paymentCountries } from '@/utils/constants';
import { Row, Col, Input, Select } from 'antd';
import { isValidNumber } from '@/utils/regex';

const labelStyle = { fontWeight: '500', display: 'block', marginBottom: 4 };

const { Option } = Select;

const DeliveryAddress = ({ formik }) => (
  <div className='order-account-form'>
    <Row gutter={16}>
      <Col span={24}>
        <label style={labelStyle}>Address Line 1</label>
        <Input
          placeholder="Address Line 1"
          name="address_line_1"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.address_line_1}
           
        />
        {formik.touched.address_line_1 && formik.errors.address_line_1 && (
          <div style={{ color: 'red' }}>{formik.errors.address_line_1}</div>
        )}
      </Col>
    </Row>
    <Row gutter={16}>
      <Col span={24}>
          <label style={labelStyle}>Address Line 2</label>
          <Input
            placeholder="Address Line 2"
            name="address_line_2"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.address_line_2}
             
          />
          {formik.touched.address_line_2 && formik.errors.address_line_2 && (
            <div style={{ color: 'red' }}>{formik.errors.address_line_2}</div>
          )}
      </Col>
    </Row>

    <Row gutter={16}>
      <Col span={12}>
          <label style={labelStyle}>Country</label>
        <Select
          placeholder="Country"
          name="country"
          onChange={value => formik.setFieldValue('country', value)}
          onBlur={formik.handleBlur}
          value={formik.values.country}
          style={{ width: '100%', marginBottom: 16 }}
        >
          {paymentCountries.map(country => (
            <Option key={country.value} value={country.value}>
              {country.label}
            </Option>
          ))}
    </Select>
    {formik.touched.country && formik.errors.country && (
      <div style={{ color: 'red' }}>{formik.errors.country}</div>
    )}
      </Col>
      <Col span={12}>
      <label style={labelStyle}>State</label>
        <Input
          placeholder="State"
          name="state"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.state}
           
        />
        {formik.touched.state && formik.errors.state && (
          <div style={{ color: 'red' }}>{formik.errors.state}</div>
        )}
      </Col>
    </Row>
   
    <Row gutter={16}>
      <Col span={12}> 
      <label style={labelStyle}>City</label>
          <Input
            placeholder="City"
            name="city"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.city}
             
          />
          {formik.touched.city && formik.errors.city && (
            <div style={{ color: 'red' }}>{formik.errors.city}</div>
          )}
      </Col>
      <Col span={12}>
      <label style={labelStyle}>Postal Code</label>
        <Input
          placeholder="ZIP Code"
          name="pincode"
          onInput={(e) => {
            e.target.value = e.target.value
              .replace(isValidNumber, "")
              .slice(0, 6);
          }}
          onChange={(e) => {
            const onlyNums = e.target.value.replace(/[^0-9]/g, '');
            formik.setFieldValue('pincode', onlyNums);
          }}
          onBlur={formik.handleBlur}
          value={formik.values.pincode}
        />
        {formik.touched.pincode && formik.errors.pincode && (
          <div style={{ color: 'red' }}>{formik.errors.pincode}</div>
        )}
      </Col>
    </Row>


  </div>
);

export default DeliveryAddress;
