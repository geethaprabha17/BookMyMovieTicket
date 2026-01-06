
import React, { useState } from 'react';
import { X, ChevronRight, Armchair, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { Movie, Seat } from '../types';

interface BookingFlowProps {
  movie: Movie;
  onClose: () => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ movie, onClose }) => {
  const [step, setStep] = useState<'time' | 'seats' | 'summary'>('time');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Generate mock seats
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const cols = 12;
  const seats: Seat[] = rows.flatMap(row => 
    Array.from({ length: cols }, (_, i) => ({
      id: `${row}${i + 1}`,
      row,
      number: i + 1,
      type: row === 'G' ? 'vip' : row === 'F' ? 'premium' : 'standard',
      price: row === 'G' ? 25 : row === 'F' ? 18 : 12,
      isOccupied: Math.random() < 0.2
    }))
  );

  const toggleSeat = (id: string) => {
    setSelectedSeats(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const totalPrice = selectedSeats.reduce((acc, seatId) => {
    const seat = seats.find(s => s.id === seatId);
    return acc + (seat?.price || 0);
  }, 0);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl" 
        onClick={onClose} 
      />
      
      <div className="relative w-full max-w-4xl bg-[#0f0f0f] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <img src={movie.poster} className="w-12 h-16 object-cover rounded-lg" alt="" />
            <div>
              <h2 className="text-xl font-bold">{movie.title}</h2>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span>{movie.duration}</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full" />
                <span>{movie.genre[0]}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          {step === 'time' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl font-bold text-center">Select Showtime</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {movie.showtimes.map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-4 rounded-2xl border transition-all ${
                      selectedTime === time
                        ? 'bg-red-600 border-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
                    }`}
                  >
                    <span className="text-lg font-bold">{time}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'seats' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-full flex justify-center py-4">
                <div className="w-4/5 h-2 bg-gradient-to-r from-transparent via-red-600 to-transparent rounded-full blur-[2px]" />
              </div>
              <p className="text-center text-[10px] uppercase tracking-[0.2em] text-gray-500 -mt-6">Cinema Screen</p>

              <div className="grid grid-cols-12 gap-2 max-w-2xl mx-auto">
                {seats.map(seat => (
                  <button
                    key={seat.id}
                    disabled={seat.isOccupied}
                    onClick={() => toggleSeat(seat.id)}
                    className={`aspect-square flex items-center justify-center rounded-md transition-all ${
                      seat.isOccupied 
                        ? 'bg-white/5 text-white/5 cursor-not-allowed' 
                        : selectedSeats.includes(seat.id)
                        ? 'bg-red-600 text-white scale-110 shadow-[0_0_10px_rgba(220,38,38,0.6)]'
                        : 'bg-white/10 text-gray-400 hover:bg-white/20'
                    }`}
                  >
                    <Armchair className="w-4 h-4" />
                  </button>
                ))}
              </div>

              <div className="flex justify-center gap-8 pt-6">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 bg-white/10 rounded-sm" />
                  <span className="text-gray-400">Available</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 bg-white/5 rounded-sm" />
                  <span className="text-gray-400">Reserved</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 bg-red-600 rounded-sm" />
                  <span className="text-gray-400">Selected</span>
                </div>
              </div>
            </div>
          )}

          {step === 'summary' && (
            <div className="space-y-8 text-center animate-in zoom-in duration-500">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-bold mb-2">Booking Confirmed!</h3>
                <p className="text-gray-500">Your digital ticket has been sent to your email.</p>
              </div>

              <div className="bg-white/5 rounded-2xl p-6 max-w-md mx-auto border border-white/5 text-left space-y-4">
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-500">Movie</span>
                  <span className="font-bold">{movie.title}</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-500">Showtime</span>
                  <span className="font-bold">{selectedTime}</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-white/10">
                  <span className="text-gray-500">Seats</span>
                  <span className="font-bold">{selectedSeats.join(', ')}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-gray-500">Total Paid</span>
                  <span className="text-xl font-bold text-red-500">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/5 bg-black/20">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Total Amount</span>
              <span className="text-2xl font-extrabold text-white">${totalPrice.toFixed(2)}</span>
            </div>
            {step !== 'summary' && (
              <button
                disabled={(step === 'time' && !selectedTime) || (step === 'seats' && selectedSeats.length === 0)}
                onClick={() => setStep(step === 'time' ? 'seats' : 'summary')}
                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-800 disabled:text-gray-500 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 transition-all"
              >
                {step === 'time' ? 'Select Seats' : 'Confirm & Pay'}
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
            {step === 'summary' && (
              <button
                onClick={onClose}
                className="bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-2xl font-bold transition-all"
              >
                Back to Home
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;
