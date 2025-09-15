import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import "./styles.css";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Header />
      <Hero openModal={() => setIsModalOpen(true)} />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Footer />
    </>
  );
}
