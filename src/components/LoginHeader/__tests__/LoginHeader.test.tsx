import { renderWithTheme, screen } from "@/test/render";
import { COMMON_TEXT, LOGIN_TEXT } from "@/constants";
import LoginHeader from "..";

describe("LoginHeader", () => {
  it("renders the brand, language toggle and private badge", () => {
    renderWithTheme(<LoginHeader />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByText(LOGIN_TEXT.brand)).toBeInTheDocument();
    expect(screen.getByRole("group", { name: COMMON_TEXT.languageLabel })).toBeInTheDocument();
    expect(screen.getByText(LOGIN_TEXT.privateBadge)).toBeInTheDocument();
  });
});
