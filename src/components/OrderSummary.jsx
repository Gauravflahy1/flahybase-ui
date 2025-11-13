'use client'
import React from 'react';
import { Card, Typography, Row, Col, Divider } from 'antd';
import Image from 'next/image';

const { Title, Text } = Typography;

const productImageMap = {
  FlahyNeuro: "/neuro/neuro-banner1.png",
  FlahyClarity: "/clarity/clarity-banner-1.webp",
  FlahyLife: "/life/flahy-banner1.png",
  FlahyRecovery: "/images/recovery_banner.png",
};

const OrderSummary = ({
  product,
  planName = 'Standard',
}) => {
  const amountInInr = +(product.amount / 100).toFixed(2);
  const subtotal = +(product.product_amount / 100).toFixed(2);
  const gstAmount = +(product.tax_amount / 100).toFixed(2);

  // ✅ Move imageSrc logic *inside* component
  const imageSrc =
    productImageMap[product?.name] ||
    "/clarity/clarity-banner-1.webp"; // fallback image

  return (
    <Card
      title={
        <span className="font-semibold lg:text-2xl text-[#0A0D13] leading-[28px] text-lg font-montserrat sm:px-0 px-[20px]">
          Order Summary
        </span>
      }
      variant="borderless"
      className="summary-section h-full shadow-none rounded-none bg-[#FEFAE5] xl:pl-[66px] md:pl-[30px] xl:px-0 pt-6 px-0"
      style={{ boxShadow: 'none' }}
    >
      {/* Product Row */}
      <Row className="items-start sm:px-0 px-[20px]" align="middle" justify="space-between">
        <Col>
          <div className="relative w-[70px] h-[70px] rounded bg-[#E6D2CE] mr-4 flex items-center justify-center font-montserrat">
            <Image
              height={70}
              width={70}
              unoptimized
              src={imageSrc}
              alt={product?.name}
              className="w-[70px] h-[70px] object-cover"
            />
            <span className="absolute -top-2 -right-2 bg-[#ACACAC] text-white text-xs w-[22px] h-[22px] font-bold rounded-full flex items-center justify-center">
              1
            </span>
          </div>
        </Col>

        <Col flex="auto">
          <Row justify="space-between" align="top">
            <Col>
              <Text strong className="block md:text-lg text-sm text-[#0A0D13] font-semibold leading-[22px] md:mb-[10px] font-montserrat">
                {product?.name}
              </Text>
              <Text type="secondary" className="block md:text-base text-xs text-[#ACACAC] font-medium leading-[12px] md:mb-1 font-montserrat">
                {planName}
              </Text>
            </Col>
            <Col style={{ textAlign: 'right' }}>
              <Text className="text-lg text-[#0A0D13] font-semibold leading-[22px]" strong>
                INR {amountInInr.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </Text>
            </Col>
          </Row>
        </Col>
      </Row>

      <Divider className="sm:bg-[#ACACAC] bg-[#E5E2D1] sm:my-6 my-[15px]" />

      <Row justify="space-between" className="sm:px-0 px-[20px]">
        <Text className="text-[15px] text-[#0A0D13] font-medium leading-[22px] font-montserrat">
          Subtotal
        </Text>
        <Text className="text-[15px] text-[#0A0D13] font-bold leading-[22px] font-montserrat">
          INR {subtotal.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
        </Text>
      </Row>

      <Row justify="space-between" className="sm:px-0 px-[20px]">
        <Text className="text-[15px] text-[#0A0D13] font-medium leading-[22px] font-montserrat">
          GST (18%)
        </Text>
        <Text className="text-[15px] text-[#0A0D13] font-bold leading-[22px]" strong>
          INR {gstAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
        </Text>
      </Row>

      <Divider className="sm:bg-[#ACACAC] bg-[#E5E2D1] sm:my-6 my-[15px]" />

      <Row className="items-center sm:px-0 px-[20px]" justify="space-between" align="bottom">
        <Col>
          <Title level={5} className="!text-[15px] text-[#0A0D13] font-medium leading-[22px] font-montserrat !mb-0">
            Total
          </Title>
        </Col>
        <Col>
          <Title
            level={4}
            className="text-[#0A0D13] md:!text-[30px] text-lg leading-[18px] font-semibold !m-0 font-montserrat"
          >
            INR {amountInInr?.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </Title>
        </Col>
      </Row>
    </Card>
  );
};

export default OrderSummary;
