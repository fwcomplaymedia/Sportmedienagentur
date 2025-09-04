export default function SEO({
  title = 'Cinemotion Media – Sport • Medien • Content',
  description = 'Content, der performt. Für Marken, die bewegen. Wir sind Sport. Wir können Medien.',
  url = 'https://example.com',
  image = '/logo.png',
}) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="theme-color" content="#111111" />
    </>
  );
}
