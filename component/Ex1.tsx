// @ts-ignore
import React, { useState } from "react";

export default function Ex1() {
    const [text, setText] = useState("");

    return (
        <div
            style={{
                maxWidth: 500,
                margin: "50px auto",
                padding: 20,
                border: "1px solid #ddd",
                borderRadius: 10,
                background: "#fff",
            }}
        >
            <h3 style={{ textAlign: "center", marginBottom: 20,color:"#000000" }}>
                Kiểm tra độ dài chuỗi nhập vào
            </h3>

            <input
                type="text"
                value={text}
                placeholder="Nhập vào đây"
                onChange={(e) => setText(e.target.value)}
                style={{
                    width: "95%",
                    padding: 10,
                    border: "1px solid #ccc",
                    borderRadius: 5,
                    marginBottom: 15,
                }}
            />

            {text.length > 5 && (
                <div
                    style={{
                        padding: 10,
                        border: "1px solid red",
                        borderRadius: 5,
                        background: "#ffe6e6",
                        color: "red",
                        textAlign: "center",
                    }}
                >
                    Chuỗi nhập vào dài hơn 5 ký tự!
                </div>
            )}
        </div>
    );
}