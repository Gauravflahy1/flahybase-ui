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
    <Card title="Order Summary" variant='borderless' className='h-full rounded-none bg-[#FEFAE5]'>
      <Row align="middle" justify="space-between">
        <Col span={4}>
          <div
            style={{
              width: 40,
              height: 40,
              backgroundColor: '#E6F4F1',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              color: '#4096ff',
            }}
          >
            📄
          </div>
        </Col>
        <Col span={20}>
          <Row justify="space-between">
            <Col>
              <Text strong>{product?.name}</Text>
              <br />
              <Text type="secondary">{planName}</Text>
            </Col>
            <Col style={{ textAlign: 'right' }}>
              <Text strong>INR {amountInInr?.toLocaleString()}</Text>
              <br />
            </Col>
          </Row>
        </Col>
      </Row>

      <Divider />

      <Row justify="space-between" style={{ marginBottom: 8 }}>
        <Text>Subtotal</Text>
        <Text>INR {subtotal.toLocaleString()}</Text>
      </Row>
      <Row justify="space-between" style={{ marginBottom: 8 }}>
        <Text>GST (18%)</Text>
        <Text>INR {gstAmount.toLocaleString()}</Text>
      </Row>

      <Divider />

      <Row justify="space-between">
        <Title level={5}>Total</Title>
        <Title level={5}>INR {amountInInr?.toLocaleString()}</Title>
      </Row>
    </Card>
  );
};

export default OrderSummary;
