'use client';
import React from 'react';
import { Input, Select } from 'antd';
import { paymentCountries } from '@/utils/constants';

const { Option } = Select;

const DeliveryAddress = ({ formik }) => (
  <div>
    <h2>Delivery Address</h2>

    <Input
      placeholder="Address Line 1"
      name="address_line_1"
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      value={formik.values.address_line_1}
      style={{ marginBottom: 16 }}
    />
    {formik.touched.address_line_1 && formik.errors.address_line_1 && (
      <div style={{ color: 'red' }}>{formik.errors.address_line_1}</div>
    )}

    <Input
      placeholder="Address Line 2"
      name="address_line_2"
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      value={formik.values.address_line_2}
      style={{ marginBottom: 16 }}
    />
    {formik.touched.address_line_2 && formik.errors.address_line_2 && (
      <div style={{ color: 'red' }}>{formik.errors.address_line_2}</div>
    )}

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
    
    <Input
      placeholder="State"
      name="state"
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      value={formik.values.state}
      style={{ marginBottom: 16 }}
    />
    {formik.touched.state && formik.errors.state && (
      <div style={{ color: 'red' }}>{formik.errors.state}</div>
    )}

    <Input
      placeholder="City"
      name="city"
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      value={formik.values.city}
      style={{ marginBottom: 16 }}
    />
    {formik.touched.city && formik.errors.city && (
      <div style={{ color: 'red' }}>{formik.errors.city}</div>
    )}

    <Input
      placeholder="ZIP Code"
      name="pincode"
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
  </div>
);

export default DeliveryAddress;
