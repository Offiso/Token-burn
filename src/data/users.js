export const users = [
  { id: 'u01', name: 'Alice Chen', initials: 'AC', dept: 'Engineering', color: '#6366f1', intensity: 1.0, avatar: 'https://i.pravatar.cc/128?img=1' },
  { id: 'u02', name: 'Bob Martinez', initials: 'BM', dept: 'Engineering', color: '#3b82f6', intensity: 0.9, avatar: 'https://i.pravatar.cc/128?img=3' },
  { id: 'u03', name: 'Carol Kim', initials: 'CK', dept: 'Data Science', color: '#22c55e', intensity: 0.85, avatar: 'https://i.pravatar.cc/128?img=5' },
  { id: 'u04', name: 'David Okafor', initials: 'DO', dept: 'Product', color: '#f59e0b', intensity: 0.6, avatar: 'https://i.pravatar.cc/128?img=7' },
  { id: 'u05', name: 'Ema Petrov', initials: 'EP', dept: 'Engineering', color: '#ec4899', intensity: 0.75, avatar: 'https://i.pravatar.cc/128?img=9' },
  { id: 'u06', name: 'Frank Li', initials: 'FL', dept: 'Research', color: '#14b8a6', intensity: 0.7, avatar: 'https://i.pravatar.cc/128?img=11' },
  { id: 'u07', name: 'Grace Tanaka', initials: 'GT', dept: 'Design', color: '#8b5cf6', intensity: 0.4, avatar: 'https://i.pravatar.cc/128?img=16' },
  { id: 'u08', name: 'Hassan Ali', initials: 'HA', dept: 'Engineering', color: '#ef4444', intensity: 0.55, avatar: 'https://i.pravatar.cc/128?img=12' },
  { id: 'u09', name: 'Iris Johansson', initials: 'IJ', dept: 'Data Science', color: '#06b6d4', intensity: 0.65, avatar: 'https://i.pravatar.cc/128?img=20' },
  { id: 'u10', name: 'Jake Wilson', initials: 'JW', dept: 'Product', color: '#f97316', intensity: 0.35, avatar: 'https://i.pravatar.cc/128?img=14' },
];

export function getUser(id) {
  return users.find((u) => u.id === id);
}
