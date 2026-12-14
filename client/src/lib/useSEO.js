import { useEffect } from 'react';

export function useSEO({ title, description, structuredData }) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Ravindra Vikram Law Associates`;
    } else {
      document.title = 'Ravindra Vikram Law Associates | A Delhi Based Full Service Law Firm';
    }

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    let scriptTag = document.getElementById('rvs-structured-data');
    if (structuredData) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'rvs-structured-data';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(structuredData);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [title, description, structuredData]);
}
