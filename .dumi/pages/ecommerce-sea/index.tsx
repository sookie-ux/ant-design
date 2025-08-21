import React, { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Carousel,
  Col,
  Input,
  Layout,
  Rate,
  Row,
  Select,
  Space,
  Statistic,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import {
  CarryOutOutlined,
  ThunderboltOutlined,
  GiftOutlined,
  SafetyCertificateOutlined,
  RocketOutlined,
  DollarCircleOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  SearchOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Header, Content } = Layout;
const { Countdown } = Statistic;

type CountryCode = 'SG' | 'MY' | 'ID' | 'TH' | 'VN' | 'PH';

interface CountryMeta {
  code: CountryCode;
  name: string;
  currency: string; // ISO code
  currencySymbol: string;
}

const COUNTRY_LIST: CountryMeta[] = [
  { code: 'SG', name: 'Singapore', currency: 'SGD', currencySymbol: 'S$' },
  { code: 'MY', name: 'Malaysia', currency: 'MYR', currencySymbol: 'RM' },
  { code: 'ID', name: 'Indonesia', currency: 'IDR', currencySymbol: 'Rp' },
  { code: 'TH', name: 'Thailand', currency: 'THB', currencySymbol: '฿' },
  { code: 'VN', name: 'Vietnam', currency: 'VND', currencySymbol: '₫' },
  { code: 'PH', name: 'Philippines', currency: 'PHP', currencySymbol: '₱' },
];

// Very rough display conversions from a USD base, for demo purpose only
const USD_TO_LOCAL: Record<string, number> = {
  SGD: 1.35,
  MYR: 4.7,
  IDR: 16000,
  THB: 36,
  VND: 25000,
  PHP: 58,
};

interface ProductItem {
  id: string;
  title: string;
  rating: number;
  basePriceUsd: number;
  image: string;
  tag?: string;
}

const SAMPLE_PRODUCTS: ProductItem[] = [
  {
    id: 'p-1',
    title: 'Wireless Earbuds Pro',
    rating: 4.8,
    basePriceUsd: 59,
    image:
      'https://images.unsplash.com/photo-1518443881211-36e1d3b6b86d?q=80&w=1200&auto=format&fit=crop',
    tag: 'Top Deal',
  },
  {
    id: 'p-2',
    title: 'Eco-friendly Water Bottle',
    rating: 4.6,
    basePriceUsd: 18,
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1200&auto=format&fit=crop',
    tag: 'Trending',
  },
  {
    id: 'p-3',
    title: 'Lightweight Running Shoes',
    rating: 4.7,
    basePriceUsd: 72,
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'p-4',
    title: 'Smart Home LED Strip',
    rating: 4.5,
    basePriceUsd: 24,
    image:
      'https://images.unsplash.com/photo-1614854262340-9f76b0d67a8e?q=80&w=1200&auto=format&fit=crop',
  },
];

function formatPrice(baseUsd: number, currency: string, symbol: string): string {
  const rate = USD_TO_LOCAL[currency] ?? 1;
  const value = Math.round(baseUsd * rate);
  // For large numbers like VND/IDR we avoid decimals
  return `${symbol}${value.toLocaleString()}`;
}

const heroSlides: Array<{ key: string; title: string; subtitle: string; bg: string }> = [
  {
    key: 'slide-1',
    title: 'The best deals across Southeast Asia',
    subtitle: 'Daily flash sales, free shipping, and secure checkout',
    bg:
      'linear-gradient(135deg, rgba(22,119,255,0.9), rgba(245,34,45,0.75)), url(https://images.unsplash.com/photo-1515168833906-d2a3b82b302a?q=80&w=1500&auto=format&fit=crop) center/cover no-repeat',
  },
  {
    key: 'slide-2',
    title: 'Shop local. Ship regional.',
    subtitle: 'Discover brands from SG, MY, ID, TH, VN, and PH',
    bg:
      'linear-gradient(135deg, rgba(0,0,0,0.55), rgba(22,119,255,0.6)), url(https://images.unsplash.com/photo-1556909114-016d41fcd6c7?q=80&w=1500&auto=format&fit=crop) center/cover no-repeat',
  },
  {
    key: 'slide-3',
    title: 'Ramadan, Songkran, Tết and more',
    subtitle: 'Seasonal campaigns tailored to every market',
    bg:
      'linear-gradient(135deg, rgba(245,34,45,0.75), rgba(250,173,20,0.7)), url(https://images.unsplash.com/photo-1507235085462-8eb170face44?q=80&w=1500&auto=format&fit=crop) center/cover no-repeat',
  },
];

const CATEGORY_TILES: Array<{ key: string; label: string; color: string; icon: React.ReactNode }> = [
  { key: 'electronics', label: 'Electronics', color: 'processing', icon: <RocketOutlined /> },
  { key: 'fashion', label: 'Fashion', color: 'magenta', icon: <GiftOutlined /> },
  { key: 'beauty', label: 'Beauty', color: 'purple', icon: <SafetyCertificateOutlined /> },
  { key: 'home', label: 'Home & Living', color: 'gold', icon: <CarryOutOutlined /> },
  { key: 'sports', label: 'Sports', color: 'blue', icon: <ThunderboltOutlined /> },
  { key: 'groceries', label: 'Groceries', color: 'green', icon: <DollarCircleOutlined /> },
];

const EcommerceSEAHomePage: React.FC = () => {
  const [country, setCountry] = useState<CountryMeta>(COUNTRY_LIST[0]);

  const convertedProducts = useMemo(
    () =>
      SAMPLE_PRODUCTS.map((p) => ({
        ...p,
        displayPrice: formatPrice(p.basePriceUsd, country.currency, country.currencySymbol),
      })),
    [country]
  );

  // Next 12 hours flash sale
  const saleDeadline = useMemo(() => Date.now() + 1000 * 60 * 60 * 12, []);

  return (
    <Layout style={{ background: '#fff' }}>
      <Header
        style={{
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingInline: 24,
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Space size={16} align="center">
          <GlobalOutlined style={{ color: '#1677ff', fontSize: 20 }} />
          <Title style={{ margin: 0 }} level={4}>SEA Shop</Title>
        </Space>
        <Space size={16} align="center">
          <Input
            allowClear
            size="large"
            placeholder="Search products, brands and more"
            prefix={<SearchOutlined />}
            style={{ width: 520 }}
          />
          <Select
            value={country.code}
            style={{ width: 200 }}
            size="large"
            onChange={(code) => {
              const next = COUNTRY_LIST.find((c) => c.code === code as CountryCode)!;
              setCountry(next);
            }}
            options={COUNTRY_LIST.map((c) => ({ label: `${c.name} (${c.currency})`, value: c.code }))}
          />
          <Button type="primary" size="large">Sign in</Button>
        </Space>
      </Header>

      <Content>
        <section style={{ position: 'relative' }}>
          <Carousel autoplay dots draggable>
            {heroSlides.map((slide) => (
              <div key={slide.key}>
                <div
                  style={{
                    height: 360,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    background: slide.bg,
                    paddingInline: 24,
                  }}
                >
                  <div style={{ maxWidth: 960 }}>
                    <Title style={{ color: '#fff', marginBottom: 8 }}>
                      {slide.title}
                    </Title>
                    <Text style={{ color: '#fff', opacity: 0.95, fontSize: 16 }}>
                      {slide.subtitle}
                    </Text>
                    <div style={{ marginTop: 24 }}>
                      <Space wrap>
                        <Tag color="green">Free Shipping</Tag>
                        <Tag color="blue">Cash on Delivery</Tag>
                        <Tag color="gold">Regional Warranty</Tag>
                        <Tag color="purple">Secure Payment</Tag>
                      </Space>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </section>

        <section style={{ padding: '32px 24px' }}>
          <Row gutter={[16, 16]}>
            {CATEGORY_TILES.map((cat) => (
              <Col xs={12} sm={8} md={8} lg={4} key={cat.key}>
                <Card hoverable>
                  <Space direction="vertical" align="center" style={{ width: '100%' }}>
                    <Badge color={cat.color as any} text={<span style={{ fontWeight: 600 }}>{cat.label}</span>} />
                    <div style={{ fontSize: 28, color: '#1677ff' }}>{cat.icon}</div>
                    <Button type="link" size="small">Shop {cat.label}</Button>
                  </Space>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        <section style={{ padding: '8px 24px 24px' }}>
          <Card
            title={
              <Space>
                <ThunderboltOutlined style={{ color: '#faad14' }} />
                <span style={{ fontWeight: 600 }}>Flash Sale</span>
              </Space>
            }
            extra={
              <Space>
                <Text type="secondary">Ends in</Text>
                <Countdown value={saleDeadline} format="HH:mm:ss" />
              </Space>
            }
          >
            <Row gutter={[16, 16]}>
              {convertedProducts.map((p) => (
                <Col xs={12} sm={12} md={8} lg={6} key={p.id}>
                  <Card
                    hoverable
                    cover={
                      <div style={{ height: 160, overflow: 'hidden' }}>
                        <img
                          alt={p.title}
                          src={p.image}
                          style={{ width: '100%', objectFit: 'cover', height: '100%' }}
                        />
                      </div>
                    }
                  >
                    <Space direction="vertical" size={6} style={{ width: '100%' }}>
                      <Text strong>{p.title}</Text>
                      <Rate disabled defaultValue={Math.round(p.rating)} />
                      <Space align="baseline">
                        <Title level={4} style={{ margin: 0 }}>
                          {p.displayPrice}
                        </Title>
                        <Tag color="red">-{Math.floor(Math.random() * 40 + 10)}%</Tag>
                        {p.tag ? <Tag color="processing">{p.tag}</Tag> : null}
                      </Space>
                      <Button type="primary" block>
                        Add to Cart
                      </Button>
                    </Space>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </section>

        <section style={{ padding: '8px 24px 48px' }}>
          <Tabs
            defaultActiveKey="new"
            items={[
              {
                key: 'new',
                label: 'New Arrivals',
                children: (
                  <Row gutter={[16, 16]}>
                    {convertedProducts.concat(convertedProducts).map((p, idx) => (
                      <Col xs={12} sm={8} md={6} lg={6} key={`${p.id}-n-${idx}`}>
                        <Card hoverable>
                          <Space direction="vertical" size={6} style={{ width: '100%' }}>
                            <Text strong ellipsis>
                              {p.title}
                            </Text>
                            <Space>
                              <EnvironmentOutlined />
                              <Text type="secondary">Ships to {country.name}</Text>
                            </Space>
                            <Title level={5} style={{ margin: 0 }}>
                              {p.displayPrice}
                            </Title>
                            <Button>See details</Button>
                          </Space>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ),
              },
              {
                key: 'best',
                label: 'Best Sellers',
                children: (
                  <Row gutter={[16, 16]}>
                    {convertedProducts.concat(convertedProducts).map((p, idx) => (
                      <Col xs={12} sm={8} md={6} lg={6} key={`${p.id}-b-${idx}`}>
                        <Card hoverable>
                          <Space direction="vertical" size={6} style={{ width: '100%' }}>
                            <Text strong ellipsis>
                              {p.title}
                            </Text>
                            <Rate disabled defaultValue={Math.round(p.rating)} />
                            <Title level={5} style={{ margin: 0 }}>
                              {p.displayPrice}
                            </Title>
                            <Button type="default">Buy now</Button>
                          </Space>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                ),
              },
            ]}
          />
        </section>

        <section style={{ padding: '0 24px 48px' }}>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Card>
                <Space>
                  <RocketOutlined style={{ color: '#1677ff' }} />
                  <Space direction="vertical" size={0}>
                    <Text strong>Fast Delivery</Text>
                    <Text type="secondary">2-5 days in major cities</Text>
                  </Space>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card>
                <Space>
                  <SafetyCertificateOutlined style={{ color: '#52c41a' }} />
                  <Space direction="vertical" size={0}>
                    <Text strong>Buyer Protection</Text>
                    <Text type="secondary">Easy returns within 15 days</Text>
                  </Space>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card>
                <Space>
                  <DollarCircleOutlined style={{ color: '#faad14' }} />
                  <Space direction="vertical" size={0}>
                    <Text strong>Multiple Payments</Text>
                    <Text type="secondary">Cards, COD, e-wallets</Text>
                  </Space>
                </Space>
              </Card>
            </Col>
          </Row>
        </section>
      </Content>
    </Layout>
  );
};

export default EcommerceSEAHomePage;

