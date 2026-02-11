import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);

export const formatDate = (date, format = 'DD MMM YYYY') => {
  if (!date) return '\u2014';
  return dayjs(date).format(format);
};

export const formatDateTime = (date) => formatDate(date, 'DD MMM YYYY, hh:mm A');

export const formatRelativeTime = (date) => {
  if (!date) return '\u2014';
  return dayjs(date).fromNow();
};

export const formatCurrency = (amount, currency = 'INR') => {
  if (amount == null) return '\u2014';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(amount);
};

export const getInitials = (name) => {
  if (!name) return '';
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
};

export const capitalizeFirst = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text || '';
  return text.slice(0, maxLength) + '...';
};
