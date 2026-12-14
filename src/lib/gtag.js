export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GOOGLE_ID

export const pageview = (url) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  })
}

export const event = ({ action, category, label, value }) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  })
}

// Browser-side record of a generated plugin download. Uses a distinct event
// name so it is not double counted with the server-side `wppb_build` event.
export const trackBuild = () => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return
  }
  window.gtag('event', 'wppb_build_client', {
    event_category: 'build-plugin',
  })
}
