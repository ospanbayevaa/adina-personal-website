import { useCallback, useState } from 'react';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Now } from '@/components/Now';
import { Education } from '@/components/Education';
import { Courses } from '@/components/Courses';
import { Projects } from '@/components/Projects';
import { Achievements } from '@/components/Achievements';
import { Languages } from '@/components/Languages';
import { Books } from '@/components/Books';
import { Hobbies } from '@/components/Hobbies';
import { MeNotMe } from '@/components/MeNotMe';
import { Game } from '@/components/Game';
import { BucketList } from '@/components/BucketList';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ProgressBar } from '@/components/ProgressBar';
import { CommandPalette } from '@/components/CommandPalette';
import { Terminal } from '@/components/Terminal';
import { SectionDivider } from '@/components/Ornament';
import { useLanguage, useDarkMode } from '@/hooks';

const EMAIL = 'a_ospanbayeva@kbtu.kz';

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const { isDark, toggle } = useDarkMode();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // ignore
    }
  }, []);

  return (
    <>
      <ProgressBar />
      <Nav
        t={t.nav}
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        toggleDark={toggle}
        openPalette={() => setPaletteOpen(true)}
        openTerminal={() => setTerminalOpen(true)}
        terminalLabel={t.terminal.open}
      />
      <main>
        <Hero t={t.hero} lang={lang} />
        <Now t={t.now} />
        <SectionDivider />
        <Education t={t.education} />
        <SectionDivider />
        <Courses t={t.courses} />
        <SectionDivider />
        <Projects t={t.projects} />
        <SectionDivider />
        <Achievements t={t.achievements} />
        <SectionDivider />
        <Languages t={t.languages} />
        <SectionDivider />
        <Books t={t.books} />
        <SectionDivider />
        <Hobbies t={t.hobbies} />
        <SectionDivider />
        <MeNotMe t={t.meNotMe} />
        <SectionDivider />
        <Game t={t.game} />
        <SectionDivider />
        <BucketList t={t.future} />
        <SectionDivider />
        <Contact t={t.contact} privacy={t.privacy} />
      </main>
      <Footer t={t.footer} />
      <CommandPalette
        t={t.palette}
        nav={t.nav}
        lang={lang}
        setLang={setLang}
        isDark={isDark}
        toggleDark={toggle}
        copyEmail={copyEmail}
        open={paletteOpen}
        setOpen={setPaletteOpen}
      />
      <Terminal t={t.terminal} open={terminalOpen} setOpen={setTerminalOpen} />
    </>
  );
}
