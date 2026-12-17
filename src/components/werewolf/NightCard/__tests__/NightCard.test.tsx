import { renderWithTheme, screen } from "@/test/render";
import { Text } from "@/components/ui/Text";
import NightCard from "..";

const HEAD = "Head";
const FIELDS = "Fields";

describe("NightCard", () => {
  it.each([
    ["wolf", "target"],
    ["witch", "potion"],
  ] as const)("shows the icon, head and fields of the %s turn", (turn, icon) => {
    const { container } = renderWithTheme(
      <NightCard turn={turn} icon={icon} head={<Text>{HEAD}</Text>}>
        <Text>{FIELDS}</Text>
      </NightCard>,
    );

    expect(container.querySelector(`[data-icon="${icon}"]`)).toBeInTheDocument();
    expect(screen.getByText(HEAD)).toBeInTheDocument();
    expect(screen.getByText(FIELDS)).toBeInTheDocument();
  });
});
