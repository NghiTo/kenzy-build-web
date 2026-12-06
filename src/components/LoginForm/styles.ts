"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
`;

export const SubmitButton = styled.button`
  ${typography.md}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.space(1)};
  width: 100%;
  min-height: ${({ theme }) => theme.sizes.control};
  padding: ${({ theme }) => `${theme.space(1)} ${theme.space(3)}`};
  border: none;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  cursor: pointer;
  transition:
    background ${({ theme }) => theme.transitions.stateChange},
    transform ${({ theme }) => theme.transitions.stateChange};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryContainer};
  }

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.primary}`};
    outline-offset: ${({ theme }) => theme.borderWidths.thick};
  }
`;
