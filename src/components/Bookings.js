import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Dialog } from "@headlessui/react";
import {
  FaHome,
  FaList,
  FaPlus,
  FaMoneyBill,
  FaEnvelope,
  FaSignOutAlt,
  FaCalendarAlt,
} from "react-icons/fa";

export default function Bookings() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const bookings = [
    {
      id: 1,
      name: "Rahul Kumar",
      checkIn: "2025-08-10",
      checkOut: "2025-08-15",
      room: "A101",
    },
    {
      id: 2,
      name: "Priya Sharma",
      checkIn: "2025-08-12",
      checkOut: "2025-08-18",
      room: "B202",
    },
    {
      id: 3,
      name: "Amit Verma",
      checkIn: "2025-08-12",
      checkOut: "2025-08-14",
      room: "C103",
    },
  ];

  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr);
  };

  const filteredBookings = bookings.filter(
    (b) =>
      selectedDate &&
      selectedDate >= b.checkIn &&
      selectedDate <= b.checkOut
  );

  // 🔁 Group booking counts per date
  const eventsMap = {};
  bookings.forEach((b) => {
    const current = new Date(b.checkIn);
    const end = new Date(b.checkOut);

    while (current <= new Date(b.checkOut)) {
      const dateStr = current.toISOString().split("T")[0];
      if (!eventsMap[dateStr]) eventsMap[dateStr] = 0;
      eventsMap[dateStr]++;
      current.setDate(current.getDate() + 1);
    }
  });

  const events = Object.entries(eventsMap).map(([date, count]) => ({
    title: `${count} Booking${count > 1 ? "s" : ""}`,
    start: date,
    display: "block",
    color: "#34D399",
  }));

  const getStatus = (booking) => {
    const today = selectedDate || new Date().toISOString().split("T")[0];
    if (today < booking.checkIn) return "Upcoming";
    if (today > booking.checkOut) return "Completed";
    return "Ongoing";
  };

  const openModal = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-green-600 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold p-6">Warden Panel</h2>
          <nav className="space-y-1">
            {[FaHome, FaList, FaPlus, FaMoneyBill, FaEnvelope, FaCalendarAlt].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="px-6 py-3 hover:bg-green-700 flex items-center gap-3 cursor-pointer"
                >
                  <Icon />
                  {["Dashboard", "My Listings", "Add PG", "Applications", "Messages", "Booking Calendar"][
                    i
                  ]}
                </div>
              )
            )}
          </nav>
        </div>
        <div className="px-6 py-4 border-t border-green-500 hover:bg-green-700 cursor-pointer flex items-center gap-3">
          <FaSignOutAlt /> Logout
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-6 bg-white grid grid-cols-3 gap-6 font-sans text-gray-800">
        {/* Calendar */}
        <div className="col-span-2 bg-green-50 border border-green-200 rounded-lg p-4 shadow">
          <h2 className="text-xl font-semibold text-green-700 mb-4">
            Booking Calendar
          </h2>
          <FullCalendar
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            events={events}
            dateClick={handleDateClick}
            height="auto"
          />
        </div>

        {/* Right Panel - Booking Details */}
        <div className="bg-green-100 border border-green-300 rounded-lg p-4 shadow h-full overflow-y-auto">
          <h2 className="text-xl font-semibold text-green-800 mb-2">
            {selectedDate
              ? `${filteredBookings.length} Booking${
                  filteredBookings.length !== 1 ? "s" : ""
                } on ${new Date(selectedDate).toDateString()}`
              : "Click a date to view bookings"}
          </h2>

          {filteredBookings.length === 0 ? (
            <p className="text-sm text-gray-600">No bookings for this date.</p>
          ) : (
            <ul className="space-y-4">
              {filteredBookings.map((b) => {
                const status = getStatus(b);
                return (
                  <li
                    key={b.id}
                    className="bg-white p-4 rounded-lg border-l-4 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer 
                    border-green-500 hover:border-green-600"
                    onClick={() => openModal(b)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-600">
                          Check-in:{" "}
                          <span className="font-semibold">{b.checkIn}</span>
                        </p>
                        <p className="text-sm text-gray-600">
                          Check-out:{" "}
                          <span className="font-semibold">{b.checkOut}</span>
                        </p>
                      </div>
                      <div
                        className={`px-2 py-1 text-xs rounded font-semibold ${
                          status === "Ongoing"
                            ? "bg-blue-100 text-blue-700"
                            : status === "Upcoming"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {status}
                      </div>
                    </div>
                    <div className="mt-2 h-1 rounded-full bg-green-200">
                      <div
                        className={`h-1 rounded-full ${
                          status === "Ongoing"
                            ? "bg-blue-500 w-2/3"
                            : status === "Upcoming"
                            ? "bg-orange-400 w-1/3"
                            : "bg-gray-500 w-full"
                        }`}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>

      {/* Modal */}
      <Dialog open={isModalOpen} onClose={closeModal} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 space-y-4">
            <Dialog.Title className="text-lg font-bold text-green-700">
              Booking Details
            </Dialog.Title>
            {selectedBooking && (
              <>
                <p>
                  <span className="font-semibold">Student:</span>{" "}
                  {selectedBooking.name}
                </p>
                <p>
                  <span className="font-semibold">Room:</span>{" "}
                  {selectedBooking.room}
                </p>
                <p>
                  <span className="font-semibold">Check-in:</span>{" "}
                  {selectedBooking.checkIn}
                </p>
                <p>
                  <span className="font-semibold">Check-out:</span>{" "}
                  {selectedBooking.checkOut}
                </p>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  {getStatus(selectedBooking)}
                </p>
                <div className="pt-4 text-right">
                  <button
                    onClick={closeModal}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
