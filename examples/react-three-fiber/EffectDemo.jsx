import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import createBlackHole from '00gamedevs-vfx/effects/black-hole';

/**
 * Drop-in React Three Fiber wrapper for any standard scene-object VFX.
 * For effects requiring `fx.render(renderer, scene, camera)`, render via a priority-1 `useFrame`.
 */
export function BlackHoleEffect({ position = [0, 0, 0], size = 1.0, speed = 1.0, loop = true }) {
  const fx = useMemo(() => createBlackHole({ size, speed }), []);

  useEffect(() => {
    fx.setOptions?.({ size, speed });
  }, [fx, size, speed]);

  useEffect(() => () => fx.dispose(), [fx]);

  useFrame((_, delta) => {
    fx.update(Math.min(delta, 0.05));
    if (loop && fx.finished) fx.reset();
  });

  return <primitive object={fx.group} position={position} />;
}
