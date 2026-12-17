import { renderWithTheme, screen } from "@/test/render";
import { TextField } from "@/components/ui/Field";
import { WEREWOLF_NIGHT_TEXT } from "@/constants";
import KillTargetCard from "..";

const { target: TEXT } = WEREWOLF_NIGHT_TEXT;
const field = () => screen.getByRole("textbox", { name: TEXT.title });

describe("KillTargetCard", () => {
  it("labels and describes the field it is given", () => {
    renderWithTheme(<KillTargetCard title={TEXT.title} hint={TEXT.hint}>{(props) => <TextField {...props} />}</KillTargetCard>);

    expect(field()).toHaveAccessibleDescription(TEXT.hint);
    expect(field()).toBeValid();
  });

  it("shows the error and marks the field as invalid", () => {
    const error = TEXT.unknown("Ben");
    renderWithTheme(
      <KillTargetCard title={TEXT.title} hint={TEXT.hint} error={error}>
        {(props) => <TextField {...props} />}
      </KillTargetCard>,
    );

    expect(screen.getByText(error)).toBeInTheDocument();
    expect(field()).toHaveAccessibleDescription(`${TEXT.hint} ${error}`);
    expect(field()).toBeInvalid();
  });
});
