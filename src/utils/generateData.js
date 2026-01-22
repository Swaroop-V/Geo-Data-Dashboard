import { faker } from '@faker-js/faker';

export const generateGeoData = (count = 5000) => {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i,
      projectName: faker.company.name(),
      // US Bounds
      latitude: faker.location.latitude({ max: 50, min: 25 }),
      longitude: faker.location.longitude({ max: -65, min: -125 }),
      status: faker.helpers.arrayElement(['Active', 'Pending', 'Completed', 'Archived']),
      lastUpdated: faker.date.recent().toISOString().split('T')[0],
    });
  }
  return data;
};