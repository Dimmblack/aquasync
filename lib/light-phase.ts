export function getLightPhase(hour: number) {
  const isNight = hour < 6 || hour >= 18.5;
  return isNight
    ? { label: 'Ночь', color: '#6366f1' }
    : { label: 'День', color: '#facc15' };
}