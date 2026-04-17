// SEO utility functions

export interface SEOData {
  title: string;
  description: string;
  image?: string;
  url?: string;
}

export function updateSEO(data: SEOData) {
  // Update document title
  document.title = `${data.title} | SYS Developers`;

  // Update meta description
  let metaDescription = document.querySelector('meta[name="description"]');
  if (!metaDescription) {
    metaDescription = document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    document.head.appendChild(metaDescription);
  }
  metaDescription.setAttribute('content', data.description);

  // Update Open Graph tags
  updateMetaTag('og:title', data.title);
  updateMetaTag('og:description', data.description);
  if (data.image) updateMetaTag('og:image', data.image);
  if (data.url) updateMetaTag('og:url', data.url);

  // Update Twitter Card tags
  updateMetaTag('twitter:title', data.title);
  updateMetaTag('twitter:description', data.description);
  if (data.image) updateMetaTag('twitter:image', data.image);
}

function updateMetaTag(property: string, content: string) {
  let meta = document.querySelector(`meta[property="${property}"], meta[name="${property}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    if (property.startsWith('og:')) {
      meta.setAttribute('property', property);
    } else {
      meta.setAttribute('name', property);
    }
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

