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

  if (f < 108) return <Scene1Problem />;
  if (f < TIMELINE.b2Start) {
    return <Push from={<Scene1Problem />} to={<Scene2And3Hud />} start={108} dur={10} smear={24} />;
  }
  if (f < 511) return <Scene2And3Hud />;
  if (f < TIMELINE.b4Start) {
    return <Push from={<Scene2And3Hud />} to={<Scene4Markdown />} start={511} dur={10} smear={24} />;
  }
  if (f < 653) return <Scene4Markdown />;
  if (f < TIMELINE.b5Start) {
    return <Push from={<Scene4Markdown />} to={<Scene5Control />} start={653} dur={10} smear={24} />;
  }
  if (f < 842) return <Scene5Control />;
  if (f < TIMELINE.b6Start) {
    return <Push from={<Scene5Control />} to={<Scene6Proof />} start={842} dur={10} smear={24} />;
  }
  return <Scene6Proof />;
};

export const Film: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#0B1112' }}>
      {/* Music bed: Sweet September (chill lo-fi hip-hop, 152.01 BPM / 76 BPM half-time), startFrom=7.83 lands lift cleanly */}
      <Music
        src="music/bed.mp3"
        startFrom={7.83}
        enterAt={0}
        volume={0.20}
        fadeIn={16}
        fadeOut={38}
        endAt={TIMELINE.total}
        duck={[278, 348, 418, 576, 749, 886]}
        duckBy={0.38}
      />

      {/* Dry UI Foley SFX synced tightly to clicks, snappy 10f turns, and typing */}
      <Sfx {...sfx['kenney-interface-tick_001']} at={68} volume={0.16} />

      {/* Act 1 -> 2 Push (108..118) & Nudge dock */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={108} volume={0.24} />
      <Sfx {...sfx['kenney-rpg-cloth3']} at={TIMELINE.b2Start} volume={0.30} />

      {/* Act 3 HUD controls (Check -> Roll -> 6px Collapse) */}
      <Sfx {...sfx['kenney-interface-click_001']} at={278} volume={0.40} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={348} volume={0.34} />
      <Sfx {...sfx['kenney-interface-click_003']} at={418} volume={0.36} />

      {/* Act 3 -> 4 Push (511..521) & Offline Markdown sync */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={511} volume={0.25} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={535} volume={0.18} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={576} volume={0.28} />

      {/* Act 4 -> 5 Push (653..663), expand, typing, commit & drag reorder */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={653} volume={0.25} />
      <Sfx {...sfx['kenney-interface-click_003']} at={681} volume={0.34} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={708} volume={0.20} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={714} volume={0.18} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={720} volume={0.20} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={726} volume={0.17} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={732} volume={0.19} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={738} volume={0.18} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={744} volume={0.18} />
      <Sfx {...sfx['kenney-interface-click_001']} at={749} volume={0.36} />
      <Sfx {...sfx['kenney-interface-click_001']} at={783} volume={0.30} />
      <Sfx {...sfx['kenney-interface-click_003']} at={815} volume={0.32} />

      {/* Act 5 -> 6 Push (842..852), Proof check-off, No-cloud beat & Trial+$9 lockup */}
      <Sfx {...sfx['kenney-rpg-cloth3']} at={842} volume={0.25} />
      <Sfx {...sfx['kenney-interface-click_001']} at={886} volume={0.42} />
      <Sfx {...sfx['kenney-interface-bong_001']} at={890} volume={0.18} />
      <Sfx {...sfx['kenney-interface-tick_001']} at={947} volume={0.22} />
      <Sfx {...sfx['mixkit-2533']} at={TIMELINE.b6Close} volume={0.24} />

      <StageDirector />
    </AbsoluteFill>
  );
};
