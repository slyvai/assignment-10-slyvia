import { Row, Col, Button } from 'antd';

const MyComponent = () => {
  return (
    <Row style={{display: 'flex', alignItems: 'center'}}>
      <Col xs={24} md={12}>
        <h1>Welcome</h1>
      </Col>
      <Col xs={24} md={12}>
        <Button type="primary">Click Me</Button>
      </Col>
    </Row>
  );
};

export default MyComponent;
