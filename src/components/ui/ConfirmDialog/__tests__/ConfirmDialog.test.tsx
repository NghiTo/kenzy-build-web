import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_GAME_TEXT } from "@/constants";
import ConfirmDialog from "..";

const TEXT = WEREWOLF_GAME_TEXT.exitDialog;

function renderDialog(open = true) {
  const onCancel = jest.fn();
  const onConfirm = jest.fn();
  renderWithTheme(
    <ConfirmDialog
      open={open}
      icon="logout"
      title={TEXT.title}
      body={TEXT.body}
      cancelLabel={TEXT.cancel}
      confirmLabel={TEXT.confirm}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />,
  );
  return { onCancel, onConfirm };
}

describe("ConfirmDialog", () => {
  it("renders nothing while closed", () => {
    renderDialog(false);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders a labelled modal and focuses the cancel button", () => {
    renderDialog();

    const dialog = screen.getByRole("dialog", { name: TEXT.title });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription(TEXT.body);
    expect(screen.getByRole("button", { name: TEXT.cancel })).toHaveFocus();
  });

  it("confirms", async () => {
    const { onConfirm, onCancel } = renderDialog();

    await userEvent.click(screen.getByRole("button", { name: TEXT.confirm }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).not.toHaveBeenCalled();
  });

  it("can hold extra content and keep confirm off", async () => {
    const onConfirm = jest.fn();
    renderWithTheme(
      <ConfirmDialog
        open
        icon="logout"
        title={TEXT.title}
        body={TEXT.body}
        cancelLabel={TEXT.cancel}
        confirmLabel={TEXT.confirm}
        onCancel={jest.fn()}
        onConfirm={onConfirm}
        confirmDisabled
      >
        {TEXT.cancel.toUpperCase()}
      </ConfirmDialog>,
    );

    expect(screen.getByRole("dialog")).toHaveTextContent(TEXT.cancel.toUpperCase());
    expect(screen.getByRole("button", { name: TEXT.confirm })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: TEXT.confirm }));
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it("cancels with the button, Escape and the backdrop", async () => {
    const { onCancel } = renderDialog();

    await userEvent.click(screen.getByRole("button", { name: TEXT.cancel }));
    await userEvent.keyboard("{Escape}");
    await userEvent.click(screen.getByRole("dialog").parentElement!);
    await userEvent.click(screen.getByRole("dialog"));

    expect(onCancel).toHaveBeenCalledTimes(3);
  });
});
