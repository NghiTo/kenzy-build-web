import type { ReactNode } from "react";
import LanguageToggle from "@/components/LanguageToggle";
import { Text } from "@/components/ui/Text";
import { Header, Lead, Titles } from "./styles";

type PageHeaderProps = {
  eyebrow: string;
  heading: string;
  // Usually a back or exit IconButton.
  leading?: ReactNode;
};

// Top bar of an in-game screen: leading action, eyebrow + page heading, language toggle.
export default function PageHeader({ eyebrow, heading, leading }: PageHeaderProps) {
  return (
    <Header>
      <Lead>
        {leading}
        <Titles>
          <Text as="span" $tone="primary">
            {eyebrow}
          </Text>
          <Text as="h1" $size="lg">
            {heading}
          </Text>
        </Titles>
      </Lead>
      <LanguageToggle />
    </Header>
  );
}
