import React from "react";
import { Helmet } from "react-helmet-async";
import metaData from "../config/meta.json";

const SEO = ({ page = "index" }) => {
  const pageMeta = metaData[page] || metaData.index;

  return (
    <Helmet>
      <title>{pageMeta.title}</title>
      <meta name="description" content={pageMeta.description} />
      <meta name="keywords" content={pageMeta.keywords} />
      <meta property="og:title" content={pageMeta.title} />
      <meta property="og:description" content={pageMeta.description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageMeta.title} />
      <meta name="twitter:description" content={pageMeta.description} />
    </Helmet>
  );
};

export default SEO;

