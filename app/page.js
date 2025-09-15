import ContentBox from "./Components/ContentBox";
import InfoBox from "./Components/InfoBox";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen font-poppins text-[15px]">
      <section className="flex flex-col gap-10 mb-6">
        <InfoBox />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-6">
          <ContentBox
            border="border-box2"
            headline="Supervisor"
            content="Monitors activity to identify project roadblocks"
            svg="/icon-supervisor.svg"
          />
          <div className="flex flex-col gap-6 lg:gap-6">
            <ContentBox
              border="border-box1"
              headline="Team Builder"
              content="Scans our talent network to create the optimal team for your project"
              svg="/icon-team-builder.svg"
            />
            <ContentBox
              border="border-box3"
              headline="Karma"
              content="Regularly evaluates our talent to ensure quality"
              svg="/icon-karma.svg"
            />
          </div>
          <ContentBox
            border="border-box4"
            headline="Calculator"
            content="Uses data from past projects to provide better delivery estimates"
            svg="/icon-calculator.svg"
          />
        </div>
      </section>
    </main>
  );
}
