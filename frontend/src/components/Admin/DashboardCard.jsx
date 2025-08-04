import React from "react";
import PropTypes from "prop-types";
import { Card, Col, Row } from "react-bootstrap";

const DashboardCard = ({ title, icon, value, bgColor }) => {
  return (
    <Card className={`mb-3 p-3 rounded ${bgColor} text-light`}>
      <Row className="align-items-center ">
        <Col xs={4}>{icon}</Col>
        <Col xs={8}>
          <Card.Title>{title}</Card.Title>
          <Card.Title>
            <strong>{value}</strong>
          </Card.Title>
        </Col>
      </Row>
    </Card>
  );
};

DashboardCard.propTypes = {
  title: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  bgColor: PropTypes.string.isRequired,
};

export default DashboardCard;
