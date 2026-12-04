// Demo tenant settings. A real SaaS app loads this record by restaurant slug
// after the server validates the current tenant and user access.
const restaurantConfig = {
  id: 'demo-restaurant',
  slug: 'juniper-table',
  name: 'Juniper Table',
  currency: 'INR',
  locale: 'en-IN',
  serviceLabel: 'Lunch service',
  table: {
    id: '12',
    startedAt: '12:06 PM',
  },
};

export default restaurantConfig;
