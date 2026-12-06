"use client";

import styled from "styled-components";

export const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
`;
