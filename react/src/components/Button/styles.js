import styled from "styled-components";

export const Button = styled.button`
    border: ${props => props.theme === "primary" ? "none" : "1px solid #fff"};
    background: ${props => props.theme === "primary" ? "#2A313C" : "transparent"};
    font-size: 16px;
    color: #fff;
    padding: 16px 32px;
    width: fit-content;
    cursor: pointer;
    border-radius: 20px;
    outline: none;

    &:hover {
        opacity: 0.8;
        background-color: ${props => props.theme === "primary" ? "#2A313C" : "#fff"};
        
        color: ${props => props.theme === "primary" ? "#fff" : "#181f36"};


    }

    &:active {
        opacity: 0.5;
    }
`