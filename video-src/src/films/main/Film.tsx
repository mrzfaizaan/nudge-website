import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Music, Push, Sfx } from '../../kit';
import { sfx } from '../../sfx';
import { Scene1Problem } from './scenes/Scene1Problem';
import { Scene2And3Hud } from './scenes/Scene2And3Hud';
import { Scene4Markdown } from './scenes/Scene4Markdown';
import { Scene5Control } from './scenes/Scene5Control';
import { Scene6Proof } from './scenes/Scene6Proof';
import { TIMELINE } from './timeline';

export { duration, JOINS, T } from './timeline';

const StageDirector: React.FC = () => {
  const f = useCurrentFrame();

  if (f < 126) return <Scene1Problem />;
  if (f < TIMELINE.b2Start) {
    return <Push from={<Scene1Problem />} to={<Scene2And3Hud />} start={126} dur={18} dir="up" smear={20} />;
  }
  if (f < 528) return <Scene2And3Hud />;
  if (f < TIMELINE.b4Start) {
    return <Push from={<Scene2And3Hud />} to={<Scene4Markdown />} start={528} dur={18} dir="left" smear={20} />;
  }
  if (f < 694) return <Scene4Markdown />;
  if (f < TIMELINE.b5Start) {
    return <Push from={<Scene4Markdown />} to={<Scene5Control />} start={694} dur={18} dir="left" smear={20} />;
  }
  if (f < 907) return <Scene5Control />;
  if (f < TIMELINE.b6Start) {
    return <Push from={<Scene5Control />} to={<Scene6Proof />} start={907} dur={18} dir="down" smear={20} />;
  }
  return <Scene6Proof />;
};

export const Film: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#0B1112' }}>
      {/* Music bed: Sweet September (chill lo-fi hip-hop, 152.01 BPM / 76 BPM half-time), startFrom=7.83 lands lift on f144 */}
      <Music
        src="music/bed.mp3"
        startFrom={7.83}
        enterAt={0}
        volume={0.20}
        fadeIn={16}
        fadeOut={38}
        endAt={TIMELINE.total}
        duck={[330, 416, 482, 620, 812, 968]}
        duckBy={0.38}
      />

      {/* Dry UI Foley SFX synced tightly to unhurried clicks, turns, and typing */}
      <Sfx {...sfx['kenney-interface-tick_001']} at={86} volume={0.16} />

      {/* Act 1 -> 2 Push & Nudge dock */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={126} volume={0.22} />
      <Sfx {...sfx['kenney-rpg-cloth3']} at={TIMELINE.b2Start} volume={0.30} />

      {/* Act 3 HUD controls (Check -> Pan/Roll -> Ghost) */}
      <Sfx {...sfx['kenney-interface-click_001']} at={330} volume={0.40} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={416} volume={0.34} />
      <Sfx {...sfx['kenney-interface-click_003']} at={482} volume={0.36} />

      {/* Act 3 -> 4 Push & Markdown sync */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={528} volume={0.24} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={564} volume={0.18} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={620} volume={0.28} />

      {/* Act 4 -> 5 Push, expand, typing, commit & drag reorder */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={694} volume={0.24} />
      <Sfx {...sfx['kenney-interface-click_003']} at={734} volume={0.34} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={766} volume={0.20} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={776} volume={0.18} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={783} volume={0.20} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={789} volume={0.17} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={796} volume={0.19} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={803} volume={0.18} />
      <Sfx {...sfx['kenney-interface-click_001']} at={812} volume={0.36} />
      <Sfx {...sfx['kenney-interface-click_001']} at={850} volume={0.30} />
      <Sfx {...sfx['kenney-interface-click_003']} at={886} volume={0.32} />

      {/* Act 5 -> 6 Push, Proof check-off & finale lockup */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={907} volume={0.24} />
      <Sfx {...sfx['kenney-interface-click_001']} at={968} volume={0.42} />
      <Sfx {...sfx['kenney-interface-bong_001']} at={972} volume={0.18} />
      <Sfx {...sfx['mixkit-2533']} at={TIMELINE.b6Close} volume={0.24} />

      <StageDirector />
    </AbsoluteFill>
  );
};
