"use client";

import { createGlobalStyle } from "styled-components";
import { typography } from "./typography";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    min-height: 100%;
  }

  body {
    display: flex;
    flex-direction: column;
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.onSurface};
    ${typography.md}
    -webkit-font-smoothing: antialiased;
  }

  button, input {
    font: inherit;
    color: inherit;
  }
`;
