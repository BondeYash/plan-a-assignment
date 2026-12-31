"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Booking = { serviceId: string; setServiceId: (id: string) => void };

const BookingContext = createContext<Booking | null>(null);

/** Lets the services list choose the service shown in the appointment form. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [serviceId, setServiceId] = useState("");
  return <BookingContext value={{ serviceId, setServiceId }}>{children}</BookingContext>;
}

export function useBooking(): Booking {
  const booking = useContext(BookingContext);
  if (!booking) throw new Error("useBooking must be used inside BookingProvider");
  return booking;
}
