"use client";

import { useEffect, useState, type FormEvent } from "react";
import styles from "@/app/private-villa-cooking-class-hoi-an/villa-cooking.module.css";

const whatsapp = "https://wa.me/84904885502";
const noticePeriod = 24 * 60 * 60 * 1000;
const hoiAnDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit",
});
const money = new Intl.NumberFormat("en-US");
const tetSurchargeStart = "2027-02-05";
const tetSurchargeEnd = "2027-02-10";
const tetSurchargeMultiplier = 1.2;
const sessions = [
  { hour: "10", label: "10:00 AM" },
  { hour: "17", label: "5:00 PM" },
];

export function VillaCookingBooking() {
  const [minDate, setMinDate] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("4");
  const [error, setError] = useState("");
  const count = Number(guests);
  const rate = count < 4 ? 900000 : 700000;
  const validCount = Number.isSafeInteger(count) && count > 0;
  const hasTetSurcharge = date >= tetSurchargeStart && date <= tetSurchargeEnd;
  const total = validCount ? rate * count * (hasTetSurcharge ? tetSurchargeMultiplier : 1) : 0;

  useEffect(() => {
    setMinDate(hoiAnDate.format(Date.now() + noticePeriod));
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const requestedDate = String(form.get("date"));
    const session = sessions.find(({ hour }) => hour === form.get("time"));
    const cutoff = Date.now() + noticePeriod;
    if (!session || Date.parse(`${requestedDate}T${session.hour}:00:00+07:00`) < cutoff) {
      setError("Choose a session that starts at least 24 hours from now, Hoi An time.");
      return;
    }
    if (!validCount) {
      setError("Please enter the number of guests.");
      return;
    }
    setError("");
    const message = [
      "Hello Hoi An Local Days, I’d like to request a private villa cooking class.",
      "",
      `Date: ${requestedDate}`,
      `Start time: ${session.label} (Hoi An time)`,
      `Guests: ${count}`,
      `Lunar New Year surcharge: ${hasTetSurcharge ? "20%" : "Not applicable"}`,
      `Estimated total: ${money.format(total)} VND`,
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `WhatsApp: ${form.get("whatsapp")}`,
      `Private villa or house address: ${form.get("property")}`,
      `Dietary requirements or allergies: ${form.get("diet") || "None provided"}`,
      "",
      "Please confirm availability for our group.",
    ].join("\n");
    window.location.assign(`${whatsapp}?text=${encodeURIComponent(message)}`);
  }

  return (
    <form className={`transfer-form ${styles.booking}`} id="booking" aria-labelledby="villa-booking-title" onSubmit={submit} onChange={() => setError("")}>
      <h2 id="villa-booking-title">Request your class</h2>
      <p>700,000 VND per guest for groups of 4 or more. For 1–3 guests, a 200,000 VND surcharge per person brings the rate to 900,000 VND per guest.</p>
      <p><strong>Lunar New Year:</strong> a 20% surcharge applies to classes from 5–10 February 2027, inclusive.</p>
      <fieldset>
        <legend>Class details</legend>
        <div className="transfer-row">
          <label>Date<input type="date" name="date" min={minDate || undefined} value={date} onChange={(event) => setDate(event.target.value)} required aria-describedby="villa-notice" /></label>
          <label>Start time<select name="time" defaultValue="" required aria-describedby="villa-notice">
            <option value="" disabled>Select a time</option>
            {sessions.map(({ hour, label }) => <option key={hour} value={hour}>{label}</option>)}
          </select></label>
        </div>
        <p id="villa-notice" className="transfer-hint">Please request at least 24 hours in advance. Times are local to Hoi An.</p>
        <label>Number of guests<input type="number" name="guests" min="1" step="1" value={guests} onChange={(event) => setGuests(event.target.value)} required /></label>
        <label>Villa or house name and address<input name="property" autoComplete="street-address" required maxLength={250} /></label>
        <label className="transfer-confirm"><input type="checkbox" required /><span>My group has exclusive use of the entire villa or house in Hoi An.</span></label>
      </fieldset>
      <fieldset>
        <legend>Your contact details</legend>
        <label>Full name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <div className="transfer-row">
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
          <label>WhatsApp<input name="whatsapp" type="tel" autoComplete="tel" placeholder="Include country code" required maxLength={60} /></label>
        </div>
        <label>Dietary requirements or allergies (optional)<textarea name="diet" maxLength={500} /></label>
      </fieldset>
      <div className={styles.total}>
        <strong>Estimated total</strong>
        <output aria-live="polite">{validCount ? `${money.format(total)} VND` : "Enter your guest count"}</output>
        {hasTetSurcharge ? <small>Includes the 20% Lunar New Year surcharge.</small> : null}
      </div>
      <p className="transfer-hint">Your booking is confirmed when we reply. No prepayment is required. Pay after the class.</p>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className="services-button services-button-dark transfer-submit" type="submit" disabled={!minDate}>Continue to WhatsApp</button>
      <p className="transfer-hint">Review and send your request in WhatsApp.</p>
      <noscript><p><a href={whatsapp}>Contact us on WhatsApp to request a class.</a></p></noscript>
    </form>
  );
}
