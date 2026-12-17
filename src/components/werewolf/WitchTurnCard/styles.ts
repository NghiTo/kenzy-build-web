"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

export const Poison = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
  padding-top: ${({ theme }) => theme.space(2)};
  border-top: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
`;

export const Label = styled.label`
  ${typography.md}
`;
