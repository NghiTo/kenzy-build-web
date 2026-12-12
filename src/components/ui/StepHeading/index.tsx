import type { ReactNode } from "react";
import { Text } from "@/components/ui/Text";
import { Lead, Row, StepNumber } from "./styles";

type StepHeadingProps = {
  step: number;
  title: string;
  id?: string;
  aside?: ReactNode;
};

// Numbered section heading, with optional content on the right.
export default function StepHeading({ step, title, id, aside }: StepHeadingProps) {
  return (
    <Row>
      <Lead>
        <StepNumber aria-hidden="true">{step}</StepNumber>
        <Text as="h2" $size="lg" id={id}>
          {title}
        </Text>
      </Lead>
      {aside}
    </Row>
  );
}
