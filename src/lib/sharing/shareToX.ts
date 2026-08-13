import { SHARE_CAPTION } from '../constants';

export function shareToX(customCaption?: string) {
  const caption = customCaption || SHARE_CAPTION;
  const encodedText = encodeURIComponent(caption);
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;
  window.open(twitterUrl, '_blank', 'noopener,noreferrer,width=600,height=400');
}
