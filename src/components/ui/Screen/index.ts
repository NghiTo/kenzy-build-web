"use client";

import styled from "styled-components";

// Root of every page. The app is mobile-only, so each screen is one
// phone-width column, centered if the window is wider.
export const Screen = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  max-width: ${({ theme }) => theme.sizes.screen};
  min-height: 100dvh;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.space(3)} ${theme.space(2)}`};
`;
