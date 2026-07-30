// Calculate minutes remaining
export const getMinutesRemaining = (scheduledTime) => {
  const now = new Date();
  const scheduled = new Date(scheduledTime);
  const diffMs = scheduled - now;
  if (diffMs <= 0) return 0;
  return Math.floor(diffMs / (1000 * 60));
};

// Format WhatsApp message
export const formatWhatsAppMessage = (customerName, businessName, businessId) => {
  return `Hi ${customerName},

Thank you for visiting ${businessName}!

We would love to hear about your experience.
Please take 30 seconds to leave us a Google Review:
https://g.page/review/${businessId}

Your feedback means the world to us!

- Team ${businessName}`;
};