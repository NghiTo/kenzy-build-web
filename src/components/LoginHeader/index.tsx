import LanguageToggle from "@/components/LanguageToggle";
import Icon from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { LOGIN_TEXT } from "@/constants";
import { Actions, Avatar, Brand, BrandName, Header, PrivateBadge } from "./styles";

export default function LoginHeader() {
  return (
    <Header>
      <Brand>
        <Avatar>
          <Icon name="gamepad" />
        </Avatar>
        <BrandName as="span">{LOGIN_TEXT.brand}</BrandName>
      </Brand>

      <Actions>
        <LanguageToggle />
        <PrivateBadge>
          <Icon name="lock" size="sm" />
          <Text as="span" $size="sm">
            {LOGIN_TEXT.privateBadge}
          </Text>
        </PrivateBadge>
      </Actions>
    </Header>
  );
}
