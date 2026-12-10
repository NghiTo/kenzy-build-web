import Link from "next/link";
import LanguageToggle from "@/components/LanguageToggle";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Text";
import { ROUTES, WEREWOLF_SETUP_TEXT } from "@/constants";
import { Header, Lead, Titles } from "./styles";

export default function WerewolfSetupHeader() {
  return (
    <Header>
      <Lead>
        <IconButton as={Link} href={ROUTES.games} $variant="surface" $size="lg" aria-label={WEREWOLF_SETUP_TEXT.backLabel}>
          <Icon name="arrowBack" />
        </IconButton>
        <Titles>
          <Text as="span" $tone="primary">
            {WEREWOLF_SETUP_TEXT.eyebrow}
          </Text>
          <Text as="h1" $size="lg">
            {WEREWOLF_SETUP_TEXT.heading}
          </Text>
        </Titles>
      </Lead>
      <LanguageToggle />
    </Header>
  );
}
