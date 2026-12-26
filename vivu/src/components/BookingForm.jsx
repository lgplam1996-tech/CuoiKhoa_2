import { useState } from 'react';
import { save } from '../api/client';
import { validateBooking } from '../utils/validate';
import { formatPrice } from '../utils/format';

const emptyForm = { fullName: '', email: '', phone: '', startDate: '', quantity: 1 };
const fields = [
  ['fullName', 'Họ tên', 'text'], ['email', 'Email', 'email'], ['phone', 'Số điện thoại', 'tel'],
  ['startDate', 'Ngày đi', 'date'], ['quantity', 'Số người', 'number'],
];

export default function BookingForm({ tour }) {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const total = tour.price * form.quantity;

  async function handleSubmit(event) {
    event.preventDefault();
    const error = validateBooking(form, tour.seats);
    if (error) return setMessage(error);
    try {
      await save('bookings', { ...form, tourId: tour.id, total, status: 'Chờ xác nhận' });
      setForm(emptyForm);
      setMessage('Đã đặt tour.');
    } catch (failure) {
      setMessage(failure.message);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {fields.map(([name, label, type]) => (
        <label key={name}>{label}
          <input type={type} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
        </label>
      ))}
      <p>Tổng tiền: {formatPrice(total)}</p>
      <button>Đặt tour</button>
      <p role="status">{message}</p>
    </form>
  );
}
