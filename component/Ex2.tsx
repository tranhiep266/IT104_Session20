// @ts-ignore
import React, { useState } from "react";

export default function Ex2() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div
            style={{
                maxWidth: 400,
                margin: "50px auto",
                padding: 20,
                border: "1px solid #ddd",
                borderRadius: 10,
                background: "#f8f8f8",
            }}
        >
            <h3 style={{ textAlign: "center", marginBottom: 20,color:"#000000" }}>
                Thông tin người dùng
            </h3>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nhập tên"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                        width: "95%",
                        padding: 10,
                        marginBottom: 10,
                        border: "1px solid #ccc",
                        borderRadius: 5,
                    }}
                />

                <input
                    type="email"
                    placeholder="Nhập email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                        width: "95%",
                        padding: 10,
                        marginBottom: 10,
                        border: "1px solid #ccc",
                        borderRadius: 5,
                    }}
                />

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: 10,
                        border: "none",
                        borderRadius: 5,
                        background: "green",
                        color: "white",
                        fontWeight: "bold",
                        cursor: "pointer",
                    }}
                >
                    Gửi
                </button>
            </form>

            {submitted && (
                <div
                    style={{
                        marginTop: 20,
                        padding: 15,
                        background: "#e8fbe8",
                        border: "1px solid #a5d6a7",
                        borderRadius: 5,
                        color:"#000000"
                    }}
                >
                    <p><b>Tên:</b> {name}</p>
                    <p><b>Email:</b> {email}</p>
                </div>
            )}
        </div>
    );
}