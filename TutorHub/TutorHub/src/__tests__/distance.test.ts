import { distanceM } from '@/utils/distance';

describe('distanceM', () => {
  const ICT_LAB = { lat: 8.4856, lng: 124.6565 };
  const NEARBY_BLDG = { lat: 8.4865, lng: 124.6565 }; // ~100 m north
  const FAR_POINT = { lat: 8.4956, lng: 124.6565 }; // ~1.11 km north

  it('returns 0 for identical coordinates', () => {
    expect(distanceM(ICT_LAB.lat, ICT_LAB.lng, ICT_LAB.lat, ICT_LAB.lng)).toBe(0);
  });

  it('estimates short campus distance within check-in range (< 200 m)', () => {
    const dist = distanceM(ICT_LAB.lat, ICT_LAB.lng, NEARBY_BLDG.lat, NEARBY_BLDG.lng);
    expect(dist).toBeGreaterThan(80);
    expect(dist).toBeLessThan(120);
  });

  it('estimates longer distance outside check-in range (> 200 m)', () => {
    const dist = distanceM(ICT_LAB.lat, ICT_LAB.lng, FAR_POINT.lat, FAR_POINT.lng);
    expect(dist).toBeGreaterThan(1000);
    expect(dist).toBeLessThan(1200);
  });
});