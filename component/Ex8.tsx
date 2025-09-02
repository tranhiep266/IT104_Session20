// @ts-ignore
import React, { useReducer, ChangeEvent } from "react";

type State = { name: string; email: string };
type Action =
    | { type: "change"; field: keyof State; value: string }
    | { type: "reset" };

const initialState: State = { name: "", email: "" };

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case "change":
            return { ...state, [action.field]: action.value };
        case "reset":
            return initialState;
        default:
            return state;
    }
}

export default function Ex8() {
    const [state, dispatch] = useReducer(reducer, initialState);

    const onInput =
        (field: keyof State) =>
            (e: ChangeEvent<HTMLInputElement>) =>
                dispatch({ type: "change", field, value: e.target.value });

    return (
        <div
            style={{
                maxWidth: 560,
                margin: "50px auto",
                padding: 24,
                border: "1px solid #e5e7eb",
                borderRadius: 12,
                background: "#fff",
            }}
        >
            <h2 style={{ textAlign: "center", marginTop: 0,color:"#000000" }}>
                User Information Form
            </h2>

            <label style={{ display: "block", margin: "10px 0 6px" }}>Tên:</label>
            <input
                type="text"
                value={state.name}
                onChange={onInput("name")}
                placeholder="Nhập tên"
                style={{
                    width: "100%",
                    padding: 12,
                    border: "1px solid #cbd5e1",
                    borderRadius: 8,
                }}
            />

            <label style={{ display: "block", margin: "14px 0 6px" }}>Email:</label>
            <input
                type="email"
                value={state.email}
                onChange={onInput("email")}
                placeholder="Nhập email"
                style={{
                    width: "100%",
                    padding: 12,
                    border: "1px solid #cbd5e1",
                    borderRadius: 8,
                }}
            />

            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                <button
                    type="button"
                    onClick={() => dispatch({ type: "reset" })}
                    style={{
                        padding: "10px 16px",
                        border: "none",
                        borderRadius: 8,
                        background: "#e5e7eb",
                        cursor: "pointer",
                    }}
                >
                    Reset
                </button>
            </div>

            <div
                style={{
                    marginTop: 18,
                    padding: 16,
                    border: "1px solid #93c5fd",
                    background: "#eff6ff",
                    borderRadius: 10,
                    color:"#000000"
                }}
            >
                <h3 style={{ marginTop: 0 }}>Thông tin người dùng:</h3>
                <p>
                    <b>Tên:</b> {state.name || "(Chưa nhập)"}
                </p>
                <p>
                    <b>Email:</b> {state.email || "(Chưa nhập)"}
                </p>
            </div>
        </div>
    );
}