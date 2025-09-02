// @ts-ignore
import React, { useReducer } from "react";

type State = { count: number };
type Action = { type: "increment" } | { type: "decrement" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

export default function Ex7() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h1 style={{ fontSize: 40 }}>Số đếm: {state.count}</h1>
      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => dispatch({ type: "increment" })}
          style={{
            padding: "10px 20px",
            margin: "0 10px",
            fontSize: 18,
          }}
        >
          Tăng
        </button>
        <button
          onClick={() => dispatch({ type: "decrement" })}
          style={{
            padding: "10px 20px",
            margin: "0 10px",
            fontSize: 18,
          }}
        >
          Giảm
        </button>
      </div>
    </div>
  );
}