import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import InfoStrip from '../../components/InfoStrip/InfoStrip';
import Generator from '../../components/Generator/Generator';
import Examples from '../../components/Examples/Examples';
import WhyGoa from '../../components/WhyGoa/WhyGoa';
import Stats from '../../components/Stats/Stats';
import EventDetails from '../../components/EventDetails/EventDetails';
import Footer from '../../components/Footer/Footer';
import Toast from '../../components/Toast/Toast';
import { useGenerator } from '../../hooks/useGenerator';

export default function Home() {
  const gen = useGenerator();

  return (
    <div className="relative">
      <Navbar />

      <main>
        <Hero />
        <InfoStrip />
        <Generator
          format={gen.format}
          setFormat={gen.setFormat}
          builderData={gen.builderData}
          updateField={gen.updateField}
          setPhoto={gen.setPhoto}
          refreshBuilderClass={gen.refreshBuilderClass}
          generatedCard={gen.generatedCard}
          isGenerating={gen.isGenerating}
          errors={gen.errors}
          activeStep={gen.activeStep}
          generate={gen.generate}
          handleDownload={gen.handleDownload}
          handleShare={gen.handleShare}
        />
        <Examples />
        {/* WhyGoa + Stats combined as one visual section */}
        <div className="relative">
          <WhyGoa />
          <Stats />
        </div>
        <EventDetails />
      </main>

      <Footer />

      <Toast toasts={gen.toasts} onRemove={gen.removeToast} />
    </div>
  );
}
