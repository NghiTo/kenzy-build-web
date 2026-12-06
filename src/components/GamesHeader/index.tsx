import LanguageToggle from "@/components/LanguageToggle";
import Icon from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { GAMES_TEXT } from "@/constants";
import { Actions, Header, LockButton, Titles } from "./styles";

type GamesHeaderProps = {
  onLock: () => void;
};

export default function GamesHeader({ onLock }: GamesHeaderProps) {
  return (
    <Header>
      <Titles>
        <Text as="span" $tone="primary">
          {GAMES_TEXT.eyebrow}
        </Text>
        <Text as="h1" $size="lg">
          {GAMES_TEXT.heading}
        </Text>
      </Titles>

      <Actions>
        <LanguageToggle />
        <LockButton type="button" aria-label={GAMES_TEXT.lockLabel} onClick={onLock}>
          <Icon name="lock" />
        </LockButton>
      </Actions>
    </Header>
  );
}
