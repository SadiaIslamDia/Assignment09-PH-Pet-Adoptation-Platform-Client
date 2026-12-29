import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | HappyTails` : 'HappyTails — Pet Adoption Platform';
  }, [title]);
}
