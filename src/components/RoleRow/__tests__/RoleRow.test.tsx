import { renderWithTheme, screen, userEvent, within } from "@/test/render";
import { WEREWOLF_PLAYER_LIMITS, WEREWOLF_ROLES, WEREWOLF_SETUP_TEXT } from "@/constants";
import RoleRow from "..";

const [werewolf] = WEREWOLF_ROLES;

function renderRow(count: number, onChange = jest.fn(), canIncrease?: boolean) {
  // A row is a list item, so render it inside a list.
  const list = document.body.appendChild(document.createElement("ul"));
  renderWithTheme(<RoleRow role={werewolf} count={count} canIncrease={canIncrease} onChange={onChange} />, { container: list });
  return onChange;
}

describe("RoleRow", () => {
  it("renders the role name, description, icon and count", () => {
    renderRow(3);
    const row = screen.getByRole("listitem", { name: werewolf.name });

    expect(within(row).getByRole("heading", { level: 3, name: werewolf.name })).toBeInTheDocument();
    expect(within(row).getByText(werewolf.description)).toBeInTheDocument();
    expect(within(row).getByText("3")).toBeInTheDocument();
    expect(row.querySelector(`[data-icon="${werewolf.icon}"]`)).toBeInTheDocument();
  });

  it("adds and removes cards of the role", async () => {
    const onChange = renderRow(3);

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreaseRole(werewolf.name) }));
    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(werewolf.name) }));

    expect(onChange.mock.calls).toEqual([
      [werewolf.id, -1],
      [werewolf.id, 1],
    ]);
  });

  it("cannot go below 0", () => {
    renderRow(0);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreaseRole(werewolf.name) })).toBeDisabled();
  });

  it("cannot go above the max player count", () => {
    renderRow(WEREWOLF_PLAYER_LIMITS.max);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(werewolf.name) })).toBeDisabled();
  });

  it("cannot add more when a deck rule blocks it", () => {
    renderRow(1, jest.fn(), false);

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(werewolf.name) })).toBeDisabled();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreaseRole(werewolf.name) })).toBeEnabled();
  });
});
