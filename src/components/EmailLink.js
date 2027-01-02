"use client";

import { useEffect, useRef, useState } from "react";

export default function EmailLink({ email }) {
  const [copyStatus, setCopyStatus] = useState("");
  const statusTimeout = useRef(null);

  useEffect(
    () => () => {
      if (statusTimeout.current !== null) {
        window.clearTimeout(statusTimeout.current);
      }
    },
    [],
  );

  function showCopyStatus(status) {
    setCopyStatus(status);

    if (statusTimeout.current !== null) {
      window.clearTimeout(statusTimeout.current);
    }

    statusTimeout.current = window.setTimeout(() => {
      setCopyStatus("");
      statusTimeout.current = null;
    }, 3000);
  }

  async function handleClick(event) {
    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    if (!isDesktop || !navigator.clipboard?.writeText) return;

    event.preventDefault();

    try {
      await navigator.clipboard.writeText(email);
      showCopyStatus("Copied to clipboard");
    } catch (error) {
      console.error("Could not copy the email address.", error);
      showCopyStatus("Copy failed");
    }
  }

  return (
    <>
      <a href={`mailto:${email}`} onClick={handleClick}>
        {email}
      </a>
      {copyStatus && (
        <div className="email-copy-notice" role="status">
          {copyStatus}
        </div>
      )}
    </>
  );
}
