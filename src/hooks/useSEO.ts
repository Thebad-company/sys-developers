import { useEffect } from 'react';
import { updateSEO, type SEOData } from '../utils/seo';

export function useSEO(data: SEOData) {
  useEffect(() => {
    updateSEO(data);
  }, [data.title, data.description, data.image, data.url]);
}

