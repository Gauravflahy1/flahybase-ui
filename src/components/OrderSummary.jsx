'use client'
import React from 'react';
import { Card, Typography, Row, Col, Divider } from 'antd';

const { Title, Text } = Typography;

const OrderSummary = ({
  product,
  planName = 'Standard',
}) => {
  const amountInInr = +(product.amount / 100).toFixed(2);
  const subtotal = +(amountInInr / 1.18).toFixed(2);
  const gstAmount = +(subtotal * 0.18).toFixed(2);

  return (
    <Card
      title={<span className=" font-semibold lg:text-2xl text-[#0A0D13] leading-[28px] text-lg">Order Summary</span>}
      variant="borderless"
      className="summary-section h-full shadow-none rounded-none bg-[#FEFAE5] xl:pl-[66px] md:pl-[30px] xl:px-0  pt-6 px-[15px]"
      style={{ boxShadow: 'none' }}
    >
      {/* Product Row */}
      <Row className='items-start' align="middle" justify="space-between">
        {/* Product Thumbnail with Badge */}
        <Col>
          <div className="relative w-[70px] h-[70px] rounded bg-[#E6D2CE] mr-4 flex items-center justify-center">
            <img
              src={product?.image}
              alt={product?.name}
              className="w-[70px] h-[70px] object-cover"
            />
            <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs w-[22px] h-[22px] font-bold rounded-full bg-[#ACACAC] flex items-center justify-center">
              1
            </span>
          </div>
        </Col>

        {/* Product Info */}
        <Col flex="auto">
          <Row justify="space-between" className='' align="top">
            <Col>
              <Text strong className="block text-lg text-[#0A0D13] font-semibold leading-[22px] mb-[10px]">{product?.name}</Text>
              <Text type="secondary" className="block text-base text-[#ACACAC] font-medium leading-[12px] mb-1">{planName}</Text>
             
            </Col>
            <Col style={{ textAlign: 'right' }}>
              <Text className='text-lg text-[#0A0D13] font-semibold leading-[22px] ' strong>INR {amountInInr?.toLocaleString()}</Text>
               <Text type="secondary" className="block text-[#595959] text-lg leading-[22px] font-medium mt-2">USD {(amountInInr / 85).toFixed(0)}</Text>
            </Col>
          </Row>
        </Col>
      </Row>

      <Divider className='bg-[#ACACAC]'/>

      {/* Subtotal */}
      <Row justify="space-between">
        <Text className='text-[15px]  text-[#0A0D13] font-medium leading-[22px] font-montserrat'>Subtotal</Text>
        <Text className='text-[15px]  text-[#0A0D13] !font-bold leading-[22px]' strong>INR {subtotal.toLocaleString()}</Text>
      </Row>

      <Divider className='bg-[#ACACAC]'/>

      {/* Total Section */}
      <Row className='items-center' justify="space-between" align="bottom">
        <Col>
          <Title level={5} className='text-[15px]  text-[#0A0D13] font-medium leading-[22px] font-montserrat !mb-0'>Total</Title>
          <Text type="secondary" className="text-sm text-[#595959] font-normal leading-[22px]">
            Additional Taxes will be added at checkout
          </Text>
        </Col>
        <Col>
          <Title level={4} className="text-[#0A0D13] !text-[30px] leading-[18px] font-semibold !m-0 ">
            INR {amountInInr?.toLocaleString()}
          </Title>
        </Col>
      </Row>
    </Card>
  );
};

export default OrderSummary;
