"use client";

import styled from "styled-components";
import { Text } from "@/components/ui/Text";

export const Main = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(3)};
  margin: auto 0;
  padding: ${({ theme }) => `${theme.space(3)} 0`};
`;

export const Intro = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
`;

export const Heading = styled(Text)`
  text-wrap: balance;
`;

export const Subtitle = styled(Text)`
  text-wrap: pretty;
`;

export const Card = styled.section`
  width: 100%;
  padding: ${({ theme }) => theme.space(3)};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

export const Footer = styled.footer`
  padding-bottom: ${({ theme }) => theme.space(1)};
  text-align: center;
`;
