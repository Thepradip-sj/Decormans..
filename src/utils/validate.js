const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const oneLine = (value, max) => clean(value, max).replace(/[\r\n]+/g, ' ');

module.exports = (body = {}) => {
  const data = {
    name: oneLine(body.name, 80),
    email: oneLine(body.email, 120),
    phone: oneLine(body.phone, 20),
    city: oneLine(body.city, 50),
    service: oneLine(body.service, 80),
    details: clean(body.details ?? body.message, 2000)
  };

  if (!data.name || !data.email || !data.phone) return { error: 'Please fill all required fields.' };
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(data.email)) return { error: 'Please enter a valid email.' };
  if (!/^\+?[\d\s-]{8,20}$/.test(data.phone)) return { error: 'Please enter a valid phone number.' };
  return { data };
};
