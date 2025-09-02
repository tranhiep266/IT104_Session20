// @ts-ignore
import React, { useEffect, useRef, useState } from "react";

export default function Ex6() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);
  const clickBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === backdropRef.current) setOpen(false);
  };

  return (
    <div>
      <div style={{ textAlign: "center", margin: "40px 0" }}>
        <button
          onClick={() => setOpen(true)}
          style={{
            padding: "10px 16px",
            background: "#22c55e",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Mở Modal
        </button>
      </div>

      {open && (
        <div
          ref={backdropRef}
          onMouseDown={clickBackdrop}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            display: "grid",
            placeItems: "center",
            zIndex: 50,
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            style={{
              width: 520,
              maxWidth: "90vw",
              background: "#fff",
              borderRadius: 12,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              padding: 24,
            }}
          >
            <h2 style={{ textAlign: "center", marginTop: 0,color:"#000000" }}>Đăng nhập</h2>

            <input
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
              style={{
                width: "95%",
                padding: 12,
                border: "1px solid #bbb",
                borderRadius: 8,
                outline: "none",
              }}
            />

            <div style={{ textAlign: "center", marginTop: 16 }}>
              <button
                onClick={() => setOpen(false)}
                style={{
                  padding: "10px 16px",
                  border: "none",
                  borderRadius: 8,
                  background: "#ef4444",
                  color: "#fff",
                  fontWeight: 600,
                }}
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}