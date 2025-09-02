// @ts-ignore
import React, { useState, useEffect } from "react";

export default function Ex4() {
    const [name, setName] = useState("");

    useEffect(() => {
        if (name) {
            document.title = `Xin chào, ${name}!`;
        } else {
            document.title = "Chào mừng bạn đến với trang của chúng tôi!";
        }
    }, [name]);

    return (
        <div
            style={{
                maxWidth: 500,
                margin: "50px auto",
                padding: 20,
                border: "1px solid #ddd",
                borderRadius: 10,
                background: "#f9f9f9",
                textAlign: "center",
                color:"#000000"
            }}
        >
            <h3>Chào mừng bạn đến với trang của chúng tôi!</h3>
            <input
                type="text"
                placeholder="Nhập tên của bạn"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                    width: "100%",
                    padding: 10,
                    marginTop: 10,
                    border: "1px solid #ccc",
                    borderRadius: 5,
                }}
            />
            <p style={{ marginTop: 10, fontStyle: "italic", color: "#666" }}>
                Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên.
            </p>
        </div>
    );
}