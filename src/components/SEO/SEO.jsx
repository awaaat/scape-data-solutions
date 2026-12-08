import SEO_OVERRIDES from '../../data/seoOverrides';
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { buildOrganizationSchema } from '../../utils/organizationSchema';

/**
 * SEO component – ensures exactly one title, one description, one canonical,
 * and unique OG tags for every page.
 */
const SEO = ({
  title,
  description,
  keywords,
  image,
  article = false,
  schema = null,
  path,
  noindex = false,
}) => {
  const location = useLocation();
  const rawPath = path || location.pathname;
  const cleanPath = rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '');
  const [seoTitle, seoDesc] = SEO_OVERRIDES[cleanPath] || [];
  title = seoTitle || title;
  description = seoDesc || description;
  const url = 'https://www.scapedatasolutions.com' + cleanPath;

  const defaultTitle = 'Scape Technologies | AI-Powered Data Analytics & Business Intelligence';
  const defaultDescription = 'Expert data analytics, BI dashboards, AI/ML solutions. We turn your data into revenue.';
  const defaultImage = '/Images/site-images/og-default.jpg';

  const BRAND = 'Scape Technologies';
  const finalTitle = title
    ? (title.includes(BRAND) ? title : title + ' | ' + BRAND)
    : defaultTitle;
  const finalDescription = description || defaultDescription;
  const finalImage = image || defaultImage;
  const finalKeywords = keywords || 'data analytics, business intelligence, AI, machine learning';

  const imageUrl = finalImage.startsWith('http') ? finalImage : `https://www.scapedatasolutions.com${finalImage}`;

  const organizationSchema = buildOrganizationSchema();
  const schemaNodes = schema
    ? (Array.isArray(schema?.['@graph']) ? schema['@graph'] : [schema])
    : [];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema, ...schemaNodes],
  };

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:site_name" content="Scape Technologies" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={imageUrl} />

      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large'} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};

export default SEO;
