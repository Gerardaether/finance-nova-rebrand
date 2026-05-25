import { MockupHome } from "@/components/sections/mockup-home";
import { MockupPage } from "@/components/sections/mockup-shell";

export default function HomePage() {
  return (
    <MockupPage activePage="home">
      <MockupHome />
    </MockupPage>
  );
}
