import React, { useState } from "react";
import Swal from "sweetalert2";

export default function BookTable() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tableNo, setTableNo] = useState("");
  const [timeIn, setTimeIn] = useState(""); // Time In
  const [timeOut, setTimeOut] = useState(""); // Time Out
  const [message, setMessage] = useState("");

  const whatsappNumber = "8344833303"; // Replace with your number

  const handleBookNow = (e) => {
    e.preventDefault();
    Swal.fire(
      "Success!",
      `Table booked successfully from ${timeIn} to ${timeOut} 🎉`,
      "success"
    );
    resetForm();
  };

  const handleWhatsApp = () => {
    const text = `Table booked successfully 🎉
Table No: ${tableNo}
Name: ${name}
Email: ${email}
Time In: ${timeIn}
Time Out: ${timeOut}
Message: ${message}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    resetForm();
  };

  const handlePayment = async () => {
    const { value: method } = await Swal.fire({
      title: "Choose Payment Method",
      input: "select",
      inputOptions: {
        paytm: "Paytm",
        debit: "Debit Card",
        credit: "Credit Card",
      },
      inputPlaceholder: "Select a method",
      showCancelButton: true,
    });

    if (method) {
      Swal.fire({
        icon: "success",
        title: "Table booked successfully 🎉",
        text: `Paid via ${
          method === "paytm"
            ? "Paytm"
            : method === "debit"
            ? "Debit Card"
            : "Credit Card"
        } from ${timeIn} to ${timeOut}`,
      });
      resetForm();
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setTableNo("");
    setTimeIn("");
    setTimeOut("");
    setMessage("");
  };

  return (
    <section className="book-table-section">
      <h2 className="section-heading">Book a Table</h2>
      <form className="book-table-form" onSubmit={handleBookNow}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Table Number"
          value={tableNo}
          onChange={(e) => setTableNo(e.target.value)}
          required
        />
        <input
          type="time"
          value={timeIn}
          onChange={(e) => setTimeIn(e.target.value)}
          required
        />
        <input
          type="time"
          value={timeOut}
          onChange={(e) => setTimeOut(e.target.value)}
          required
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            marginTop: "15px",
            flexWrap: "wrap",
          }}
        >
          <button type="submit">Book Now</button>
          <button type="button" onClick={handleWhatsApp}>
            Book via WhatsApp
          </button>
          <button type="button" onClick={handlePayment}>
            Pay Now
          </button>
        </div>
      </form>
    </section>
  );
}
