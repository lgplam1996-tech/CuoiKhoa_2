import { useState } from 'react';
import { save, remove } from '../../api/client';
import useList from '../../utils/useList';

const emptyTour = { name: '', region: 'Bắc', price: '', days: '', seats: '', image: '', description: '' };

export default function TourManager() {
  const { list, status, reload } = useList('tours');
  const [form, setForm] = useState(emptyTour);
  const [keyword, setKeyword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || form.price <= 0 || form.days <= 0 || form.seats <= 0) {
      return setError('Nhập tên; giá, số ngày, số chỗ phải lớn hơn 0.');
    }
    await save('tours', form);
    setForm(emptyTour);
    setError('');
    reload();
  }

  async function handleDelete(id) {
    if (!window.confirm('Xóa tour này?')) return;
    await remove('tours', id);
    reload();
  }

  return (
    <section>
      <h2>Quản lý tour</h2>
      <form className="form" onSubmit={handleSubmit}>
        {Object.keys(emptyTour).map((key) => (
          <input key={key} placeholder={key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        ))}
        <button>{form.id ? 'Lưu thay đổi' : 'Thêm tour'}</button>
        <p role="alert">{error || status}</p>
      </form>
      <input placeholder="Tìm tour" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      {list.filter((tour) => tour.name.toLowerCase().includes(keyword.toLowerCase())).map((tour) => (
        <div className="row" key={tour.id}>
          <span>{tour.name}</span>
          <button onClick={() => setForm(tour)}>Sửa</button>
          <button onClick={() => handleDelete(tour.id)}>Xóa</button>
        </div>
      ))}
    </section>
  );
}
