import { useState } from "react";
import styled from "styled-components";

const StyledOutput = styled.h3<{ negative: boolean }>`
  color: ${(props) => (props.negative ? "red" : "black")};
`;

export default function Projects() {
    const [input1, setInput1] = useState("");
    const [input2, setInput2] = useState("");
    const [output, setOutput] = useState(0);

    function doAdd() {
        setOutput(Number(input1) + Number(input2));
    }

    function doSubtract() {
        setOutput(Number(input1) - Number(input2));
    }

    function doMultiply() {
        setOutput(Number(input1) * Number(input2));
    }

    function doDivide() {
        setOutput(Number(input1) / Number(input2));
    }

    return (
        <main>
            <h2>Calculator</h2>

            <label htmlFor="first">First number</label>
            <input
                id="first"
                value={input1}
                onChange={(e) => setInput1(e.target.value)}
            />

            <label htmlFor="second">Second number</label>
            <input
                id="second"
                value={input2}
                onChange={(e) => setInput2(e.target.value)}
            />

            <div>
                <button onClick={doAdd}>+</button>
                <button onClick={doSubtract}>-</button>
                <button onClick={doMultiply}>*</button>
                <button onClick={doDivide}>/</button>
            </div>

            <StyledOutput negative={output < 0}>
                Result: {output}
            </StyledOutput>
        </main>
    );
}