"use client";

import styled from "styled-components";
import { typography } from "@/styles/typography";

export const Card = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.space(2)};
  padding: ${({ theme }) => theme.space(2)};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  box-shadow: ${({ theme }) => theme.shadows.sm};
`;

export const Presets = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.space(1)};
`;

export const Custom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space(2)};
  padding-top: ${({ theme }) => theme.space(2)};
  border-top: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
`;

export const Label = styled.label`
  ${typography.md}
  min-width: 0;
  color: ${({ theme }) => theme.colors.onSurfaceVariant};
`;

export const Controls = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${({ theme }) => theme.space(1)};
`;

export const CountInput = styled.input`
  ${typography.md}
  width: ${({ theme }) => theme.space(8)};
  height: ${({ theme }) => theme.sizes.iconButton};
  border: ${({ theme }) => `${theme.borderWidths.thin} solid ${theme.colors.outlineVariant}`};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.surfaceContainerLowest};
  color: ${({ theme }) => theme.colors.onSurface};
  font-variant-numeric: tabular-nums;
  text-align: center;
  appearance: textfield;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    margin: 0;
    appearance: none;
  }

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.primary};
    outline: ${({ theme }) => `${theme.borderWidths.thick} solid ${theme.colors.focusRing}`};
  }
`;
