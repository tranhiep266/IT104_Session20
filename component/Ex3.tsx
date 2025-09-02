// @ts-ignore
import React, { useEffect } from "react";

export default function Ex3() {
    useEffect(() => {
        console.log("Component đã được render lần đầu!");
    }, []);

    return (
        <div
            style={{
                textAlign: "center",
                marginTop: 50,
                fontSize: 20,
                fontWeight: "bold",
            }}
        >
            Chào mừng bạn đến với ứng dụng của chúng tôi!
        </div>
    );
}