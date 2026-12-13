// Counts visits and records how pages are used (PostHog). Runs on the real website only.
// The booking page is counted, but never recorded, and its clicks and answers are never sent.
(function () {
  if (!/^(www\.)?evergreendoorsmarketing\.com$/.test(location.hostname)) return;
  var booking = /\/book(\.html)?\/?$/.test(location.pathname);
  var ph = window.posthog = window.posthog || [];
  ph.people = ph.people || [];
  ph._i = [["phc_wzRddDK2vF2JRyY5DEk7Vn4cgXDZdMcHz5ME8GEi3Cay", {
    api_host: "https://us.i.posthog.com",
    persistence: "sessionStorage",          // no cookies; forgotten when the tab closes
    person_profiles: "identified_only",     // we never identify anyone
    respect_dnt: true,
    autocapture: !booking,
    capture_dead_clicks: false,
    capture_heatmaps: !booking,
    capture_pageview: true,
    capture_pageleave: true,
    disable_surveys: true,
    disable_session_recording: booking,
    session_recording: { maskAllInputs: true, recordCrossOriginIframes: false }
  }, "posthog"]];
  ph.__SV = 1;
  var s = document.createElement("script");
  s.async = true; s.crossOrigin = "anonymous";
  s.src = "https://us-assets.i.posthog.com/static/array.js";
  document.head.appendChild(s);
})();
