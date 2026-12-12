import { renderWithTheme, screen, userEvent } from "@/test/render";
import { Text } from "@/components/ui/Text";
import { WEREWOLF_GAME_TEXT } from "@/constants";
import Modal from "..";

const TEXT = WEREWOLF_GAME_TEXT.exitDialog;

function renderModal(onDismiss?: () => void) {
  renderWithTheme(
    <Modal labelledBy="modal-title" describedBy="modal-body" onDismiss={onDismiss}>
      <Text as="h2" id="modal-title">
        {TEXT.title}
      </Text>
      <Text id="modal-body">{TEXT.body}</Text>
    </Modal>,
  );
}

describe("Modal", () => {
  it("renders a labelled, described modal dialog", () => {
    renderModal();

    const dialog = screen.getByRole("dialog", { name: TEXT.title });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription(TEXT.body);
  });

  it("dismisses on Escape and on the backdrop, not on the panel", async () => {
    const onDismiss = jest.fn();
    renderModal(onDismiss);

    await userEvent.keyboard("{Escape}");
    await userEvent.click(screen.getByRole("dialog"));
    await userEvent.click(screen.getByRole("dialog").parentElement!);

    expect(onDismiss).toHaveBeenCalledTimes(2);
  });

  it("cannot be dismissed without onDismiss", async () => {
    renderModal();

    await userEvent.keyboard("{Escape}");
    await userEvent.click(screen.getByRole("dialog").parentElement!);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
