"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(1)};
  width: 100%;
`;

export const Label = styled.label`
  ${typography.md}
  color: ${({ theme }) => theme.colors.onSurface};
`;

export const InputWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const LeadingIcon = styled.span`
  position: absolute;
  left: ${({ theme }) => theme.space(2)};
  display: inline-flex;
  color: ${({ theme }) => theme.colors.onSurfaceVariant};
  pointer-events: none;
`;

export const Input = styled.input`
  ${typography.md}
  width: 100%;
  min-height: ${({ theme }) => theme.sizes.control};
  padding: ${({ theme }) => `${theme.space(1)} ${theme.space(6)}`};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  color: ${({ theme }) => theme.colors.onSurface};

  &::placeholder {
    color: ${({ theme }) => theme.colors.onSurfaceVariant};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.focusRing}`};
  }

  &[aria-invalid="true"] {
    border-color: ${({ theme }) => theme.colors.error};
  }
`;

export const ToggleButton = styled.button`
  position: absolute;
  right: ${({ theme }) => theme.space(1)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.sizes.iconButton};
  height: ${({ theme }) => theme.sizes.iconButton};
  border: none;
  border-radius: ${({ theme }) => theme.radii.pill};
  background: transparent;
  color: ${({ theme }) => theme.colors.onSurfaceVariant};
  cursor: pointer;
  transition: background ${({ theme }) => theme.transitions.stateChange};

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceContainerLow};
  }

  &:focus-visible {
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.primary}`};
  }
`;
