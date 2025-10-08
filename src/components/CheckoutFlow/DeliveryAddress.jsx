'use client';
import React, { useEffect, useState } from 'react';
import { State, City } from 'country-state-city';
import { Row, Col, Input, Select } from 'antd';

const { Option } = Select;

const labelStyle = { fontWeight: '500', display: 'block', marginBottom: 4 };

const DeliveryAddress = ({ formik }) => {
  const [locationData, setLocationData] = useState({
    states: [],
    cities: [],
  });

  // Load states on mount (India only)
  useEffect(() => {
    const allStates = State.getStatesOfCountry('IN');
    setLocationData(prev => ({
      ...prev,
      states: allStates,
      cities: [],
    }));
  }, []);

  // Load cities when state changes
  useEffect(() => {
    if (formik.values.state) {
      const selectedState = locationData.states.find(
        (s) => s.name === formik.values.state
      );
      if (selectedState) {
        const allCities = City.getCitiesOfState('IN', selectedState.isoCode);
        setLocationData(prev => ({
          ...prev,
          cities: allCities,
        }));
        formik.setFieldValue('city', '');
      }
    }
  }, [formik.values.state]);

  return (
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
        <Col xs={24} sm={12}>
          <label style={labelStyle}>Country</label>
          <Select
            showSearch
            placeholder="Country"
            value="India"
            disabled
            style={{ width: '100%' }}
          >
            <Option value="India">India</Option>
          </Select>
        </Col>

        <Col xs={24} sm={12}>
          <label style={labelStyle}>State</label>
          <Select
            showSearch
            placeholder="Select State"
            value={formik.values.state}
            onChange={(value) => formik.setFieldValue('state', value)}
            onBlur={formik.handleBlur}
            style={{ width: '100%' }}
          >
            <Option value="" disabled>Select State</Option>
            {locationData.states.map((state) => (
              <Option key={state.isoCode} value={state.name}>
                {state.name}
              </Option>
            ))}
          </Select>
          {formik.touched.state && formik.errors.state && (
            <div style={{ color: 'red', paddingTop: "15px" }}>{formik.errors.state}</div>
          )}
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <label style={labelStyle}>City</label>
          <Select
            showSearch
            placeholder="Select City"
            value={formik.values.city}
            onChange={(value) => formik.setFieldValue('city', value)}
            onBlur={formik.handleBlur}
            style={{ width: '100%' }}
            disabled={!locationData.cities.length}
          >
            <Option value="" disabled>Select City</Option>
            {locationData.cities.map((city) => (
              <Option key={city.name} value={city.name}>
                {city.name}
              </Option>
            ))}
          </Select>
          {formik.touched.city && formik.errors.city && (
            <div style={{ color: 'red', paddingTop: "15px" }}>{formik.errors.city}</div>
          )}
        </Col>

        <Col xs={24} sm={12}>
          <label style={labelStyle}>Postal Code</label>
          <Input
            placeholder="ZIP Code"
            name="pincode"
            onInput={(e) => {
              e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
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
};

export default DeliveryAddress;
