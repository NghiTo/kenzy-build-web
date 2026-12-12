import { renderWithTheme, screen, userEvent } from "@/test/render";
import { WEREWOLF_DEFAULT_SETUP, WEREWOLF_FACTION_FILTERS, WEREWOLF_ROLES, WEREWOLF_SETUP_TEXT } from "@/constants";
import { maxWolves } from "@/lib/werewolf";
import RoleList from "..";

const COUNTS = { ...WEREWOLF_DEFAULT_SETUP.roles };
const PLAYERS = 6;

describe("RoleList", () => {
  it("renders the step heading and every enabled role", () => {
    renderWithTheme(<RoleList players={PLAYERS} counts={COUNTS} onChange={jest.fn()} />);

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
    renderWithTheme(<RoleList players={PLAYERS} counts={COUNTS} onChange={jest.fn()} />);

    const group = screen.getByRole("group", { name: WEREWOLF_SETUP_TEXT.filtersLabel });
    expect(group.children).toHaveLength(WEREWOLF_FACTION_FILTERS.length);
    for (const filter of WEREWOLF_FACTION_FILTERS) {
      expect(filter === "all" || WEREWOLF_ROLES.some((role) => role.faction === filter)).toBe(true);
    }
  });

  it("filters the roles by faction", async () => {
    renderWithTheme(<RoleList players={PLAYERS} counts={COUNTS} onChange={jest.fn()} />);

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
    renderWithTheme(<RoleList players={PLAYERS} counts={COUNTS} onChange={onChange} />);
    const [role] = WEREWOLF_ROLES;

    await userEvent.click(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(role.name) }));

    expect(onChange).toHaveBeenCalledWith(role.id, 1);
  });

  it("shows the wolf limit and stops adding wolves once it is reached", () => {
    const wolf = WEREWOLF_ROLES.find((role) => role.id === "werewolf")!;
    const villager = WEREWOLF_ROLES.find((role) => role.id === "villager")!;
    const limit = maxWolves(PLAYERS);
    renderWithTheme(<RoleList players={PLAYERS} counts={{ ...COUNTS, [wolf.id]: limit }} onChange={jest.fn()} />);

    expect(screen.getByText(WEREWOLF_SETUP_TEXT.wolfLimit(limit))).toBeInTheDocument();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(wolf.name) })).toBeDisabled();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(villager.name) })).toBeEnabled();
  });

  it("stops adding villagers one short of the player count, keeping a seat for a wolf", () => {
    const wolf = WEREWOLF_ROLES.find((role) => role.id === "werewolf")!;
    const villager = WEREWOLF_ROLES.find((role) => role.id === "villager")!;
    renderWithTheme(
      <RoleList players={PLAYERS} counts={{ ...COUNTS, [villager.id]: PLAYERS - 1 }} onChange={jest.fn()} />,
    );

    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(villager.name) })).toBeDisabled();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(wolf.name) })).toBeEnabled();
  });

  it("allows a single Witch", () => {
    const witch = WEREWOLF_ROLES.find((role) => role.id === "witch")!;
    renderWithTheme(<RoleList players={PLAYERS} counts={{ ...COUNTS, [witch.id]: 1 }} onChange={jest.fn()} />);

    expect(screen.getByRole("listitem", { name: witch.name })).toHaveTextContent(witch.description);
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(witch.name) })).toBeDisabled();
    expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.decreaseRole(witch.name) })).toBeEnabled();
  });

  it("stops adding any role once the deck is full", () => {
    const wolf = WEREWOLF_ROLES.find((role) => role.id === "werewolf")!;
    const villager = WEREWOLF_ROLES.find((role) => role.id === "villager")!;
    renderWithTheme(
      <RoleList
        players={PLAYERS}
        counts={{ ...COUNTS, [wolf.id]: 1, [villager.id]: PLAYERS - 1 }}
        onChange={jest.fn()}
      />,
    );

    for (const role of WEREWOLF_ROLES) {
      expect(screen.getByRole("button", { name: WEREWOLF_SETUP_TEXT.increaseRole(role.name) })).toBeDisabled();
    }
  });
});
