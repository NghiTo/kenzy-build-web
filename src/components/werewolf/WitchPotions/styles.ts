"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

// Sits under the Witch's name field, set apart by a line.
export const Potions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
  margin-top: ${({ theme }) => theme.space(1)};
  padding-top: ${({ theme }) => theme.space(2)};
  border-top: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
`;

export const Potion = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
`;

export const Label = styled.label`
  ${typography.md}
`;
