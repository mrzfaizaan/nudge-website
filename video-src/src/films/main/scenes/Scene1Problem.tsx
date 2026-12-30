import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { At, at, Camera, ease, InkLine, live, mix, Pointer } from '../../../kit';
import { BRAND } from '../../../brand';
import { BloatedCloudTodoWindow, OsDesktopStage } from '../../../app-ui';
import { TIMELINE } from '../timeline';

export const Scene1Problem: React.FC = () => {
  const f = useCurrentFrame();

  const push = at(f, 0, TIMELINE.b1End - 10, ease.out);
  const idleRaw = live(f, { start: 0, drift: 6, push: 0.012, roll: 0.05, seed: 1, fps: 30 });
  const idleWeight = at(f, 6, 16, ease.out) * (1 - at(f, TIMELINE.b1End - 18, 12, ease.inOut));
  const camZoom = mix(push, 1.0, 1.028) * (1 + (idleRaw.scale - 1) * idleWeight);
  const camX = idleRaw.x * idleWeight;
  const camY = Math.min(-540 * (1 - 1 / camZoom), idleRaw.y * idleWeight);
  const camRz = idleRaw.rotate * idleWeight;

  // Deliberate single click at f68 (glide 38..56, settle 12f -> click f68 -> hold until 10f Push at f108)
  const CLICK_F = 68;

  return (
    <AbsoluteFill>
      <Camera cam={{ x: camX, y: camY, zoom: camZoom, rz: camRz }}>
        <OsDesktopStage
          theme="dark"
          activeApp="Browser"
          activeFile="workspace-tasks (14 tabs)"
          timeLabel="Tue 9:41 AM"
        >
          <At x={400} y={265} anchor="topleft">
            <BloatedCloudTodoWindow width={1120} height={640} />
          </At>

          <Pointer
            start={38}
            exitAt={TIMELINE.b1End - 12}
            clicks={[CLICK_F]}
            size={38}
            ring={BRAND.emerald}
            keys={[
              { f: 38, x: 1180, y: 740 },
              { f: 56, x: 930, y: 550, curve: ease.inOut },
              { f: CLICK_F + 20, x: 930, y: 550 },
              { f: TIMELINE.b1End - 12, x: 990, y: 580, curve: ease.out },
            ]}
          />
        </OsDesktopStage>
      </Camera>

      <InkLine
        text="Your tasks shouldn’t cost 387 MB"
        at={6}
        gap={6}
        size={64}
        weight={500}
        color="#FFFFFF"
        accents={{ 4: BRAND.emerald, 5: BRAND.emerald }}
        tint="#72858B"
        enter="rise"
        x={960}
        y={175}
      />
    </AbsoluteFill>
  );
};
