import type { Metadata } from "next";
import LoginScreen from "@/components/LoginScreen";
import { LOGIN_TEXT } from "@/constants";

export const metadata: Metadata = {
  title: LOGIN_TEXT.pageTitle,
};

export default function LoginPage() {
  return <LoginScreen />;
}
