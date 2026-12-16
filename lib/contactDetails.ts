export const GENERAL_INQUIRIES_EMAIL = "media@anushagroup.com";

export const DELHI_EXPERIENCE_CENTRE_ADDRESS =
  "Level 2, Avenue 9, Mehrauli-Gurgaon Rd, New Manglapuri, Sultanpur, New Delhi, Delhi 110030";

const delhiMapQuery = encodeURIComponent(DELHI_EXPERIENCE_CENTRE_ADDRESS);

export const DELHI_EXPERIENCE_CENTRE_DIRECTIONS =
  `https://www.google.com/maps/dir/?api=1&destination=${delhiMapQuery}`;

export const DELHI_EXPERIENCE_CENTRE_MAP =
  `https://maps.google.com/maps?q=${delhiMapQuery}&z=14&output=embed`;
