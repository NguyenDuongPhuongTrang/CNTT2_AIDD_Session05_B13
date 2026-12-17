import {useEffect, useState} from 'react';
import {formatDate} from './dateUtils.js';

const DEFAULT_DATE = '2026-12-14';

/** Daily meeting room overview screen with KPI summary cards and room availability grid. */
export default function Overview({selectedDate, onDateChange, onBookRoom}) {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetch(`/api/overview?date=${encodeURIComponent(selectedDate)}`)
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.error || 'Không tải được dữ liệu tổng quan');
        }
        return result;
      })
      .then((data) => {
        if (active) {
          setOverview(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  const handleDateInput = (event) => {
    const nextDate = event.target.value || DEFAULT_DATE;
    onDateChange(nextDate);
  };

  return (
    <section className="overview" aria-label="Tổng quan tình hình đặt phòng">
      <div className="overview-toolbar">
        <label className="overview-date-label">
          <span>Xem ngày:</span>
          <input
            type="date"
            className="overview-date-input"
            value={selectedDate}
            onChange={handleDateInput}
          />
        </label>
        <span className="overview-date-display">{formatDate(selectedDate)}</span>
      </div>

      {loading && <p className="status-text">Đang tải dữ liệu tổng quan...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && overview && (
        <>
          <div className="kpi-grid">
            <article className="kpi-card">
              <p className="kpi-label">Lịch hiệu lực</p>
              <p className="kpi-value">{overview.summary.activeBookings}</p>
            </article>
            <article className="kpi-card">
              <p className="kpi-label">Phòng có lịch</p>
              <p className="kpi-value">
                {overview.summary.busyRooms} / {overview.summary.totalRooms}
              </p>
            </article>
            <article className="kpi-card">
              <p className="kpi-label">Lịch đã hủy</p>
              <p className="kpi-value">{overview.summary.cancelledBookings}</p>
              <p className="kpi-note">Giữ lịch sử đối soát</p>
            </article>
          </div>

          {overview.rooms.length === 0 ? (
            <div className="empty-state">
              <p>Chưa có phòng họp nào.</p>
            </div>
          ) : (
            <div className="room-grid">
              {overview.rooms.map((room) => (
                <article key={room.id} className="room-card overview-room-card">
                  <div className="overview-room-body">
                    <div className="overview-room-header">
                      <div>
                        <h2 className="room-name">{room.name}</h2>
                        <p className="room-capacity">Sức chứa: {room.capacity} người</p>
                      </div>
                      <span className="room-status-badge">
                        {room.activeCount > 0 ? `${room.activeCount} lịch` : 'Trống cả ngày'}
                      </span>
                    </div>

                    <div className="overview-slots">
                      {room.bookings.length > 0 ? (
                        room.bookings.map((booking) => (
                          <div key={booking.id} className="overview-slot-item">
                            {booking.startTime}–{booking.endTime} · {booking.title} ({booking.owner})
                          </div>
                        ))
                      ) : (
                        <div className="overview-slot-empty">Chưa có lịch đặt</div>
                      )}
                    </div>

                    {room.cancelledCount > 0 && (
                      <p className="overview-room-cancelled">Đã hủy: {room.cancelledCount} lịch</p>
                    )}
                  </div>

                  <button
                    type="button"
                    className="btn-primary room-book-btn"
                    onClick={() => onBookRoom(room.id, selectedDate)}
                  >
                    Đặt phòng này
                  </button>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
