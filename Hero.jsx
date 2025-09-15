export default function Hero({ openModal }) {
  return (
    <section className="hero">
      <h2>Human stories & ideas</h2>
      <p>A place to read, write, and deepen your understanding</p>
      <button className="btn" onClick={openModal}>Start reading</button>
    </section>
  );
}

