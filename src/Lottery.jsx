import { useState } from "react";

export function Lottery() {
  let [Ticket, setTicketValue] = useState(Math.floor(Math.random() * 1000));
  let [Message, setMessage] = useState("");

  const sumOfDigits = (num) => {
    return num
      .toString()
      .split("")
      .reduce((acc, digit) => acc + Number(digit), 0);
  };

  const getNewTicket = () => {
    const newTicket = Math.floor(Math.random() * 1000);
    setTicketValue(newTicket);

    const sum = sumOfDigits(newTicket);

    if (sum === 15) {
      setMessage("🎉 Congratulations! You Win!");
    } else {
      setMessage("😅 Try Again! Generate a new ticket.");
    }
  };

  return (
    <div>
      <h2>You Won AnyThing</h2>
      <div>
        <h1 style={{ marginTop: "20px" }}>{Message}</h1>
        <p>Lottery Ticket = {Ticket}</p>
        <button onClick={getNewTicket}>Get New Ticket</button>
      </div>
    </div>
  );
}
