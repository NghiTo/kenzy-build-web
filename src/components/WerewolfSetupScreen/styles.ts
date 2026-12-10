"use client";

import styled from "styled-components";
import { Screen } from "@/components/ui/Screen";

// Extra bottom room so the last role is not hidden behind the balance dock.
export const Page = styled(Screen)`
  padding-bottom: ${({ theme }) => theme.space(20)};
`;
