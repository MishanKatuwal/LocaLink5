"use client"

import React, { useEffect, useMemo, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ChevronLeft, Info } from "lucide-react"

const SeatLayouts = () => {
  const { id, date } = useParams()
  const navigate = useNavigate()
  const [selectedSeats, setSelectedSeats] = useState([])
  const [selectedShowtime, setSelectedShowtime] = useState("09:45 AM")
  const [seats, setSeats] = useState([])
  const [holdHydrated, setHoldHydrated] = useState(false)

  const showtimes = ["09:45 AM", "12:30 PM", "03:15 PM", "06:00 PM"]

  const HOLD_MINUTES = 15

  const seatLayoutKey = useMemo(() => `seatLayout:${id}:${date}`, [id, date])
  const seatHoldKey = useMemo(() => `seatHold:${id}:${date}:${selectedShowtime}`, [id, date, selectedShowtime])
  const seatShowtimeKey = useMemo(() => `seatShowtime:${id}:${date}`, [id, date])

  const generateSeats = (seed) => {
    const seats = []
    const rows = 10
    const seatsPerRow = 16
    const aisle = 8

    for (let row = 0; row < rows; row++) {
      for (let seat = 0; seat < seatsPerRow; seat++) {
        if (seat === aisle) continue

        let status = "available"
        let price = 20

        if (row < 3) {
          status = "premium"
          price = 35
        } else if (row < 6) {
          price = 25
        }

        // Deterministic "booked" pattern so the layout is consistent across reloads.
        if ((row * 17 + seat * 23 + seed) % 19 === 0) {
          status = "booked"
        }

        seats.push({
          id: `${String.fromCharCode(65 + row)}${seat + 1}`,
          row: String.fromCharCode(65 + row),
          number: seat + 1,
          status,
          price,
        })
      }
    }
    return seats
  }

  useEffect(() => {
    try {
      const stored = localStorage.getItem(seatLayoutKey)
      if (stored) {
        setSeats(JSON.parse(stored))
        return
      }
      let seed = 0
      const seedSource = `${id || "event"}-${date || "date"}`
      for (let i = 0; i < seedSource.length; i++) {
        seed = (seed * 31 + seedSource.charCodeAt(i)) % 100000
      }
      const fresh = generateSeats(seed)
      localStorage.setItem(seatLayoutKey, JSON.stringify(fresh))
      setSeats(fresh)
    } catch {
      setSeats([])
    }
  }, [seatLayoutKey, id, date])

  useEffect(() => {
    try {
      const storedShowtime = localStorage.getItem(seatShowtimeKey)
      if (storedShowtime) {
        setSelectedShowtime(storedShowtime)
      }
    } catch {
      // ignore
    }
  }, [seatShowtimeKey])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(seatHoldKey)
      if (!stored) {
        setSelectedSeats([])
        setHoldHydrated(true)
        return
      }
      const parsed = JSON.parse(stored)
      if (!parsed?.expiresAt || Date.now() > parsed.expiresAt) {
        localStorage.removeItem(seatHoldKey)
        setSelectedSeats([])
        setHoldHydrated(true)
        return
      }
      setSelectedSeats(parsed.seats || [])
      setHoldHydrated(true)
    } catch {
      setSelectedSeats([])
      setHoldHydrated(true)
    }
  }, [seatHoldKey])

  useEffect(() => {
    if (!holdHydrated) return
    if (!selectedSeats.length) {
      localStorage.removeItem(seatHoldKey)
      return
    }
    const expiresAt = Date.now() + HOLD_MINUTES * 60 * 1000
    const payload = { seats: selectedSeats, expiresAt }
    localStorage.setItem(seatHoldKey, JSON.stringify(payload))
  }, [selectedSeats, seatHoldKey, holdHydrated])

  useEffect(() => {
    if (!holdHydrated) return undefined
    if (!selectedSeats.length) return undefined
    const stored = localStorage.getItem(seatHoldKey)
    if (!stored) return undefined
    let expiresAt = 0
    try {
      expiresAt = JSON.parse(stored)?.expiresAt || 0
    } catch {
      expiresAt = 0
    }
    if (!expiresAt) return undefined
    const ms = Math.max(0, expiresAt - Date.now())
    const timeout = setTimeout(() => {
      localStorage.removeItem(seatHoldKey)
      setSelectedSeats([])
    }, ms)
    return () => clearTimeout(timeout)
  }, [seatHoldKey, selectedSeats, holdHydrated])

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === seatShowtimeKey && event.newValue) {
        setSelectedShowtime(event.newValue)
        return
      }
      if (event.key !== seatHoldKey) return
      if (!event.newValue) {
        setSelectedSeats([])
        return
      }
      try {
        const parsed = JSON.parse(event.newValue)
        if (!parsed?.expiresAt || Date.now() > parsed.expiresAt) {
          setSelectedSeats([])
          return
        }
        setSelectedSeats(parsed.seats || [])
      } catch {
        setSelectedSeats([])
      }
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [seatHoldKey, seatShowtimeKey])

  const toggleSeat = (seatId) => {
    const seat = seats.find((s) => s.id === seatId)
    if (seat.status === "booked") return

    setSelectedSeats((prev) => (prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]))
  }

  const getSeatClass = (seat) => {
    if (selectedSeats.includes(seat.id)) return "bg-[#E50914] border-[#E50914]"
    if (seat.status === "booked") return "bg-gray-700 border-gray-700 cursor-not-allowed"
    if (seat.status === "premium") return "bg-purple-500/20 border-purple-500 hover:bg-purple-500/40"
    return "bg-white/10 border-white/30 hover:bg-white/20"
  }

  const calculateTotal = () => {
    return selectedSeats.reduce((total, seatId) => {
      const seat = seats.find((s) => s.id === seatId)
      return total + (seat?.price || 0)
    }, 0)
  }

  const subtotal = calculateTotal()
  const convenienceFee = selectedSeats.length * 2
  const total = subtotal + convenienceFee

  const handleContinueToPayment = () => {
    if (selectedSeats.length === 0) return

    navigate("/checkout", {
      state: {
        eventName: "Summer Music Festival 2024",
        eventId: id,
        selectedSeats,
        totalAmount: total,
        showtime: selectedShowtime,
        date: `June ${date}, 2025`,
      },
    })
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Seat Selection Area */}
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold mb-6">Select Your Seat</h1>

            {/* Showtime Selection */}
            <div className="mb-8">
              <h3 className="text-sm text-gray-400 mb-3">Available Showtimes</h3>
              <div className="flex gap-3 flex-wrap">
                {showtimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => {
                      setSelectedShowtime(time)
                      try {
                        localStorage.setItem(seatShowtimeKey, time)
                      } catch {
                        // ignore
                      }
                    }}
                    className={`px-6 py-2 rounded-full border-2 transition-all ${
                      selectedShowtime === time
                        ? "bg-[#E50914] border-[#E50914]"
                        : "bg-white/5 border-white/10 hover:border-white/30"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Screen */}
            <div className="mb-8">
              <div className="relative">
                <div className="h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent rounded-full mb-2" />
                <p className="text-center text-sm text-gray-400">SCREEN</p>
              </div>
            </div>

            {/* Seating Chart */}
            <div className="bg-white/5 rounded-xl p-6 mb-6">
              <div className="overflow-x-auto">
                <div className="inline-block min-w-full">
                  {Array.from({ length: 10 }).map((_, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center gap-2 mb-2">
                      <span className="w-6 text-center text-sm text-gray-500 mr-2">
                        {String.fromCharCode(65 + rowIndex)}
                      </span>
                      {seats
                        .filter((seat) => seat.row === String.fromCharCode(65 + rowIndex))
                        .map((seat, seatIndex) => (
                          <React.Fragment key={seat.id}>
                            {seatIndex === 7 && <div className="w-8" />}
                            <button
                              onClick={() => toggleSeat(seat.id)}
                              disabled={seat.status === "booked"}
                              className={`w-8 h-8 rounded-t-lg border-2 transition-all ${getSeatClass(seat)}`}
                              title={`${seat.id} - $${seat.price}`}
                            />
                          </React.Fragment>
                        ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-t-lg bg-white/10 border-2 border-white/30" />
                  <span className="text-sm text-gray-400">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-t-lg bg-[#E50914] border-2 border-[#E50914]" />
                  <span className="text-sm text-gray-400">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-t-lg bg-gray-700 border-2 border-gray-700" />
                  <span className="text-sm text-gray-400">Booked</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-t-lg bg-purple-500/20 border-2 border-purple-500" />
                  <span className="text-sm text-gray-400">Premium</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 rounded-xl p-6 sticky top-8">
              <h3 className="text-xl font-bold mb-4">Booking Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Selected Seats</span>
                  <span className="font-medium">{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Showtime</span>
                  <span className="font-medium">{selectedShowtime}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Date</span>
                  <span className="font-medium">June {date}, 2025</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Convenience Fee</span>
                  <span>${convenienceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-[#E50914]">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleContinueToPayment}
                disabled={selectedSeats.length === 0}
                className="w-full py-3 bg-[#E50914] hover:bg-[#c50813] disabled:bg-gray-700 disabled:cursor-not-allowed rounded-full font-medium transition-colors"
              >
                Continue to Payment
              </button>

              <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg flex gap-2">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-300">
                  Please review your seat selection carefully. Seats cannot be changed after booking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SeatLayouts
