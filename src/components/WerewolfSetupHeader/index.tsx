import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { ROUTES, WEREWOLF_SETUP_TEXT } from "@/constants";

export default function WerewolfSetupHeader() {
  return (
    <PageHeader
      eyebrow={WEREWOLF_SETUP_TEXT.eyebrow}
      heading={WEREWOLF_SETUP_TEXT.heading}
      leading={
        <IconButton as={Link} href={ROUTES.games} $variant="surface" $size="lg" aria-label={WEREWOLF_SETUP_TEXT.backLabel}>
          <Icon name="arrowBack" />
        </IconButton>
      }
    />
  );
}
