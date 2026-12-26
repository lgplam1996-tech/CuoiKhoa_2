import { save } from '../../api/client';
import useList from '../../utils/useList';
import { formatPrice } from '../../utils/format';

export default function BookingManager() {
  const { list, status, reload } = useList('bookings');

  async function changeStatus(booking, nextStatus) {
    await save('bookings', { ...booking, status: nextStatus });
    reload();
  }

  return (
    <section>
      <h2>Đơn đặt tour</h2>
      <p>{status || (!list.length && 'Chưa có đơn nào.')}</p>
      {list.map((booking) => (
        <div className="row" key={booking.id}>
          <span>{booking.fullName}, {booking.phone}, {formatPrice(booking.total)}</span>
          <select value={booking.status} onChange={(e) => changeStatus(booking, e.target.value)}>
            <option>Chờ xác nhận</option><option>Đã xác nhận</option><option>Đã hủy</option>
          </select>
        </div>
      ))}
    </section>
  );
}
