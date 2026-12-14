"use client";

import { useState } from "react";
import Modal from "./Modal";

export default function LoginButton() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowModal(true)}>
        Login
      </button>

      {showModal && (
        <Modal onClose={() => setShowModal(false)} />
      )}
    </>
  );
};