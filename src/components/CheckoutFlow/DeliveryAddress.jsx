'use client';
import React, { useEffect, useState } from 'react';
import { Country, State, City } from 'country-state-city';
import { Row, Col, Input, Select } from 'antd';

const { Option } = Select;

const labelStyle = { fontWeight: '500', display: 'block', marginBottom: 4 };

const DeliveryAddress = ({ formik }) => {
  const [locationData, setLocationData] = useState({
    countries: [],
    states: [],
    cities: [],
  });

  // Load countries on mount
  useEffect(() => {
    const allCountries = Country.getAllCountries();
    setLocationData(prev => ({ ...prev, countries: allCountries }));
  }, []);

  // Load states when country changes
  useEffect(() => {
    if (formik.values.country) {
      const selectedCountry = locationData.countries.find(
        (c) => c.name === formik.values.country
      );
      if (selectedCountry) {
        const allStates = State.getStatesOfCountry(selectedCountry.isoCode);
        setLocationData(prev => ({
          ...prev,
          states: allStates,
          cities: [],
        }));
        formik.setFieldValue('state', '');
        formik.setFieldValue('city', '');
      }
    }
  }, [formik.values.country]);

  // Load cities when state changes
  useEffect(() => {
    if (formik.values.country && formik.values.state) {
      const selectedCountry = locationData.countries.find(
        (c) => c.name === formik.values.country
      );
      const selectedState = locationData.states.find(
        (s) => s.name === formik.values.state
      );
      if (selectedCountry && selectedState) {
        const allCities = City.getCitiesOfState(
          selectedCountry.isoCode,
          selectedState.isoCode
        );
        setLocationData(prev => ({ ...prev, cities: allCities }));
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
            placeholder="Select Country"
            value={formik.values.country}
            onChange={(value) => formik.setFieldValue('country', value)}
            onBlur={formik.handleBlur}
            style={{ width: '100%' }}
          >
            {locationData.countries.map((country) => (
              <Option key={country.isoCode} value={country.name}>
                {country.name}
              </Option>
            ))}
          </Select>
          {formik.touched.country && formik.errors.country && (
            <div style={{ color: 'red' }}>{formik.errors.country}</div>
          )}
        </Col>

        <Col xs={24} sm={12}>
          <label style={labelStyle}>State</label>
          <Select
            placeholder="Select State"
            value={formik.values.state}
            onChange={(value) => formik.setFieldValue('state', value)}
            onBlur={formik.handleBlur}
            style={{ width: '100%' }}
            disabled={!locationData.states.length}
          >
            {locationData.states.map((state) => (
              <Option key={state.isoCode} value={state.name}>
                {state.name}
              </Option>
            ))}
          </Select>
          {formik.touched.state && formik.errors.state && (
            <div style={{ color: 'red' }}>{formik.errors.state}</div>
          )}
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <label style={labelStyle}>City</label>
          <Select
            placeholder="Select City"
            value={formik.values.city}
            onChange={(value) => formik.setFieldValue('city', value)}
            onBlur={formik.handleBlur}
            style={{ width: '100%' }}
            disabled={!locationData.cities.length}
          >
            {locationData.cities.map((city) => (
              <Option key={city.name} value={city.name}>
                {city.name}
              </Option>
            ))}
          </Select>
          {formik.touched.city && formik.errors.city && (
            <div style={{ color: 'red' }}>{formik.errors.city}</div>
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
