import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_DAY_TEXT } from "@/constants";
import VoteDialog from "..";

const { vote: TEXT } = WEREWOLF_DAY_TEXT;
const CANDIDATES = [
  { index: 0, name: "Anna" },
  { index: 2, name: "Chi" },
];

function renderVote(open = true) {
  const onCancel = jest.fn();
  const onConfirm = jest.fn();
  const view = renderWithTheme(
    <VoteDialog open={open} candidates={CANDIDATES} onCancel={onCancel} onConfirm={onConfirm} />,
  );
  return { ...view, onCancel, onConfirm };
}

const select = () => screen.getByRole("combobox", { name: TEXT.selectLabel });
const confirm = () => screen.getByRole("button", { name: TEXT.confirm });

describe("VoteDialog", () => {
  it("renders nothing while closed", () => {
    renderVote(false);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("lists the candidates and keeps confirm off until one is picked", () => {
    renderVote();

    expect(screen.getByRole("dialog", { name: TEXT.title })).toHaveAccessibleDescription(TEXT.body);
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      TEXT.placeholder,
      "Anna",
      "Chi",
    ]);
    expect(confirm()).toBeDisabled();
  });

  it("confirms the picked player by their roster index", async () => {
    const { onConfirm } = renderVote();

    await userEvent.selectOptions(select(), "Chi");
    expect(confirm()).toBeEnabled();
    await userEvent.click(confirm());

    expect(onConfirm).toHaveBeenCalledWith(2);
  });

  it("cancels and forgets the pick", async () => {
    const { onCancel, rerender } = renderVote();

    await userEvent.selectOptions(select(), "Anna");
    await userEvent.click(screen.getByRole("button", { name: TEXT.cancel }));
    expect(onCancel).toHaveBeenCalledTimes(1);

    rerender(<VoteDialog open candidates={CANDIDATES} onCancel={onCancel} onConfirm={jest.fn()} />);
    expect(select()).toHaveValue("");
    expect(confirm()).toBeDisabled();
  });
});
