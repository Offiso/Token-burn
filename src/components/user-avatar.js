import { getUser } from '../data/users.js';

export function userAvatarHTML(userId, size = '') {
  const user = getUser(userId);
  if (!user) return '';
  const cls = size ? `user-avatar user-avatar--${size}` : 'user-avatar';
  return `<img class="${cls}" src="${user.avatar}" alt="${user.initials}">`;
}
