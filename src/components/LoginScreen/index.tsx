"use client";

import { useRouter } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import LoginHeader from "@/components/LoginHeader";
import { Screen } from "@/components/ui/Screen";
import { Text } from "@/components/ui/Text";
import { LOGIN_TEXT, ROUTES } from "@/constants";
import { unlockVault } from "@/lib/vault";
import { Card, Footer, Heading, Intro, Main, Subtitle } from "./styles";

export default function LoginScreen() {
  const router = useRouter();

  const handleUnlock = () => {
    unlockVault();
    router.push(ROUTES.games);
  };

  return (
    <Screen>
      <LoginHeader />

      <Main>
        <Intro>
          <Heading as="h1" $size="lg">
            {LOGIN_TEXT.heading}
          </Heading>
          <Subtitle $tone="onSurfaceVariant">{LOGIN_TEXT.subtitle}</Subtitle>
        </Intro>

        <Card>
          <LoginForm onUnlock={handleUnlock} />
        </Card>
      </Main>

      <Footer>
        <Text $tone="onSurfaceVariant">{LOGIN_TEXT.footer}</Text>
      </Footer>
    </Screen>
  );
}
