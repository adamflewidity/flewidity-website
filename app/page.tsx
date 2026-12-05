import ReviewToggle from "@/components/ReviewToggle";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Story from "@/components/Story";
import { Contact, Intro, People, Supply, Work } from "@/components/content";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Story />
        <Intro />
        <Work />
        <People />
        <Supply />
        <Contact />
      </main>
      <SiteFooter />
      {process.env.NODE_ENV === "development" && <ReviewToggle />}
    </>
  );
}
