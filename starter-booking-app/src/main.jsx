import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import MyBookings from './MyBookings.jsx';
import Overview from './Overview.jsx';
import Rooms from './Rooms.jsx';
import './styles.css';

const TITLES = {
  overview: 'Tổng quan',
  rooms: 'Phòng họp',
  book: 'Đặt phòng họp',
  my: 'Lịch của tôi',
};

function App() {
  const [screen, setScreen] = useState('overview');
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [bookingDate, setBookingDate] = useState(null);

  const handleBookRoom = (roomId, date) => {
    setSelectedRoomId(roomId ?? null);
    setBookingDate(date ?? null);
    setScreen('book');
  };

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>{TITLES[screen]}</h1>
        <nav className="app-nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className={screen === 'overview' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('overview')}
          >
            Tổng quan
          </button>
          <button
            type="button"
            className={screen === 'rooms' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('rooms')}
          >
            Phòng họp
          </button>
          <button
            type="button"
            className={screen === 'book' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => handleBookRoom()}
          >
            Đặt phòng
          </button>
          <button
            type="button"
            className={screen === 'my' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setScreen('my')}
          >
            Lịch của tôi
          </button>
        </nav>
      </header>
      {screen === 'overview' && (
        <Overview
          selectedDate={selectedDate}
          onDateChange={setSelectedDate}
          onBookRoom={handleBookRoom}
        />
      )}
      {screen === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
      {screen === 'book' && <BookingForm initialRoomId={selectedRoomId} initialDate={bookingDate} />}
      {screen === 'my' && <MyBookings onBookRoom={() => handleBookRoom()} />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
