export function validateBooking({ fullName, email, phone, startDate, quantity }, seats) {
  if (!fullName.trim()) return 'Hãy nhập họ tên.';
  if (!/^\S+@\S+\.\S+$/.test(email)) return 'Email chưa đúng định dạng.';
  if (!/^0\d{9}$/.test(phone)) return 'Số điện thoại gồm 10 số, bắt đầu bằng 0.';
  if (!startDate || new Date(startDate) <= new Date()) return 'Ngày đi phải sau hôm nay.';
  if (quantity < 1 || quantity > seats) return `Số người từ 1 đến ${seats}.`;
  return '';
}
