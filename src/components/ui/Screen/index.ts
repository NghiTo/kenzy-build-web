"use client";

import styled from "styled-components";

type ScreenProps = {
  // Leaves room at the bottom for a <BottomDock>.
  $docked?: boolean;
};

// Root of every page. The app is mobile-only, so each screen is one
// phone-width column, centered if the window is wider.
// Give a child `margin: auto 0` to center it and push later siblings to the bottom.
export const Screen = styled.div<ScreenProps>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(3)};
  width: 100%;
  max-width: ${({ theme }) => theme.sizes.screen};
  min-height: 100dvh;
  margin: 0 auto;
  padding: ${({ theme }) => `${theme.space(2)} ${theme.space(2)}`};
  padding-bottom: ${({ theme, $docked }) => ($docked ? theme.space(20) : theme.space(2))};
`;
