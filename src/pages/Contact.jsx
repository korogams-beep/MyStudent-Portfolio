import { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault(); // stops the page from reloading on submit
    setSent(true);
  }

  return (
    <div>
      <h1>Contact Me</h1>
      <p>Email: korogams@gmail.com</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          placeholder="Your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>

      {sent && <p>Thanks for reaching out, welcome anytime! {name}!</p>}
    </div>
  );
}