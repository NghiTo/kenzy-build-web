import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_DEFAULT_SETUP, WEREWOLF_FACTION_FILTERS, WEREWOLF_ROLES, WEREWOLF_SETUP_TEXT } from "@/constants";
import RoleList from "..";

const COUNTS = { ...WEREWOLF_DEFAULT_SETUP.roles };

describe("RoleList", () => {
  it("renders the step heading and every enabled role", () => {
    renderWithTheme(<RoleList counts={COUNTS} onChange={jest.fn()} />);

    expect(screen.getByRole("region", { name: WEREWOLF_SETUP_TEXT.rolesStep })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(WEREWOLF_ROLES.length);
    for (const role of WEREWOLF_ROLES) {
      expect(screen.getByRole("listitem", { name: role.name })).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.all })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("only offers filters for factions that have roles", () => {
    renderWithTheme(<RoleList counts={COUNTS} onChange={jest.fn()} />);

    const group = screen.getByRole("group", { name: WEREWOLF_SETUP_TEXT.filtersLabel });
    expect(group.children).toHaveLength(WEREWOLF_FACTION_FILTERS.length);
    for (const filter of WEREWOLF_FACTION_FILTERS) {
      expect(filter === "all" || WEREWOLF_ROLES.some((role) => role.faction === filter)).toBe(true);
    }
  });

  it("filters the roles by faction", async () => {
    renderWithTheme(<RoleList counts={COUNTS} onChange={jest.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.wolf }));

    const wolves = WEREWOLF_ROLES.filter((role) => role.faction === "wolf");
    expect(screen.getAllByRole("listitem")).toHaveLength(wolves.length);
    for (const role of wolves) {
      expect(screen.getByRole("listitem", { name: role.name })).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.wolf })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.filters.village }));
    expect(screen.getAllByRole("listitem")).toHaveLength(
      WEREWOLF_ROLES.filter((role) => role.faction === "village").length,
    );
  });

  it("passes count changes up", async () => {
    const onChange = jest.fn();
    renderWithTheme(<RoleList counts={COUNTS} onChange={onChange} />);
    const [role] = WEREWOLF_ROLES;

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(role.name) }));

    expect(onChange).toHaveBeenCalledWith(role.id, 1);
  });
});
