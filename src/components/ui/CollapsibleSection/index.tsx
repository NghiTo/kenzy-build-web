import { useId, useState, type ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Text";
import type { ColorToken } from "@/styles/theme";
import { Head, List, Section, Titles } from "./styles";

type CollapsibleSectionProps = {
  title: string;
  // Short line under the title, e.g. a count.
  meta: string;
  metaTone?: ColorToken;
  // Put the meta next to the title instead of under it (for short titles).
  inlineMeta?: boolean;
  // Accessible label of the show/hide button.
  toggleLabel: string;
  // List items (<li>) shown while the section is open.
  children: ReactNode;
  // Shown under the list, and stays when the list is folded away.
  footer?: ReactNode;
};

// Titled list that the host can fold away. Starts open.
export default function CollapsibleSection({
  title,
  meta,
  metaTone = "onSurfaceVariant",
  inlineMeta = false,
  toggleLabel,
  children,
  footer,
}: CollapsibleSectionProps) {
  const headingId = useId();
  const listId = useId();
  const [expanded, setExpanded] = useState(true);

  return (
    <Section aria-labelledby={headingId}>
      <Head>
        <Titles $inline={inlineMeta}>
          <Text as="h2" $size="lg" id={headingId}>
            {title}
          </Text>
          <Text as="span" $tone={metaTone}>
            {meta}
          </Text>
        </Titles>
        <IconButton
          type="button"
          aria-label={toggleLabel}
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((open) => !open)}
        >
          <Icon name={expanded ? "expandLess" : "expandMore"} />
        </IconButton>
      </Head>
      <List id={listId} hidden={!expanded}>
        {children}
      </List>
      {footer}
    </Section>
  );
}
