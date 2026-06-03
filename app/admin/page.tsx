"use client";
import { useEffect, useState } from "react";

type Booking = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
  createdAt: string;
};

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/bookings")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setBookings(data.bookings);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Adminpanel</h1>
          <p className="text-gray-500 mt-1">Alla inkomna bokningar</p>
        </div>
        <span className="bg-black text-white font-semibold px-4 py-2 rounded-full text-sm">
          {bookings.length} bokningar
        </span>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Laddar bokningar...</div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <p className="text-gray-400 text-lg">Inga bokningar ännu.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">{b.name}</h2>
                  <p className="text-gray-500 font-medium">{b.service}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-800 font-medium">{b.date} kl. {b.time}</p>
                  <p className="text-gray-400 text-sm">{new Date(b.createdAt).toLocaleDateString("sv-SE")}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600">
                <p>📧 {b.email}</p>
                <p>📞 {b.phone}</p>
                {b.message && <p>💬 {b.message}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
