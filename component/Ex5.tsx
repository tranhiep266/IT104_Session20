// @ts-ignore
import React, { useState, useEffect } from "react";

export default function Ex5() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);

        console.log("Timer bắt đầu chạy...");
        return () => {
            clearInterval(interval);
            console.log("Timer đã được dọn dẹp!");
        };
    }, []);

    return (
        <div
            style={{
                textAlign: "center",
                marginTop: 50,
                fontSize: 24,
                fontWeight: "bold",
            }}
        >
            Bộ đếm thời gian: {count} giây
        </div>
    );
}