import React from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";

const Meta = ({ title, description, keywords }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
    </Helmet>
  );
};

Meta.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
};

Meta.defaultProps = {
  title: "MERN Shop | Buy Electronics Online",
  description:
    "Browse and buy the latest electronic gadgets and devices on our online store. Find great deals on smartphones, laptops, and more. Fast shipping and secure payments.",
  keywords:
    "electronics, gadgets, smartphones, laptops, online shopping, tech accessories",
};

export default Meta;
