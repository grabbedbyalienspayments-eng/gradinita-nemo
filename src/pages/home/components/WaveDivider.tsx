interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
  height?: number;
  waveStyle?: 'dome' | 'angle' | 'ripple' | 'coral' | 'seabed';
}

/**
 * Multi-style organic section separator.
 * dome    → classic dome curve
 * angle   → diagonal skewed cut
 * ripple  → double overlapping dome (underwater)
 * coral   → asymmetric with coral-like CSS bumps
 * seabed  → layered sand/seabed effect
 */
const WaveDivider = ({
  topColor,
  bottomColor,
  flip = false,
  height = 64,
  waveStyle = 'dome',
}: WaveDividerProps) => {

  if (waveStyle === 'angle') {
    const skewDeg = flip ? 2 : -2;
    return (
      <div style={{ backgroundColor: bottomColor, overflow: 'hidden', height: `${height}px`, position: 'relative', marginTop: '-1px' }}>
        <div style={{
          position: 'absolute', top: 0, left: '-5%', right: '-5%', height: '100%',
          backgroundColor: topColor,
          transform: `skewY(${skewDeg}deg)`,
          transformOrigin: flip ? 'bottom left' : 'top left',
        }} />
      </div>
    );
  }

  if (waveStyle === 'ripple') {
    return (
      <div style={{ backgroundColor: bottomColor, overflow: 'hidden', height: `${height}px`, position: 'relative', marginTop: '-1px' }}>
        <div style={{
          position: 'absolute', top: 0, left: '-8%', right: '-8%', height: '100%',
          backgroundColor: topColor,
          borderRadius: flip ? '60% 60% 0 0' : '0 0 60% 60%',
          transform: 'scaleX(1.1)',
        }} />
        <div style={{
          position: 'absolute',
          top: flip ? 'unset' : '40%', bottom: flip ? '40%' : 'unset',
          left: '-10%', right: '-10%', height: '65%',
          backgroundColor: bottomColor, opacity: 0.4,
          borderRadius: flip ? '55% 55% 0 0' : '0 0 55% 55%',
          transform: 'scaleX(1.2)',
        }} />
      </div>
    );
  }

  // CORAL: asymmetric with organic bumps simulating coral reef silhouette
  if (waveStyle === 'coral') {
    return (
      <div style={{ backgroundColor: bottomColor, overflow: 'hidden', height: `${height + 20}px`, position: 'relative', marginTop: '-1px' }}>
        {/* Base layer */}
        <div style={{
          position: 'absolute', top: 0, left: '-3%', right: '-3%', height: '75%',
          backgroundColor: topColor,
        }} />
        {/* Coral bump left — tall thin */}
        <div style={{
          position: 'absolute', top: 0, left: '8%',
          width: '22px', height: `${(height + 20) * 0.85}px`,
          backgroundColor: topColor,
          borderRadius: '50% 50% 0 0 / 30% 30% 0 0',
        }} />
        {/* Coral bump mid-left */}
        <div style={{
          position: 'absolute', top: 0, left: '18%',
          width: '38px', height: `${(height + 20) * 0.72}px`,
          backgroundColor: topColor,
          borderRadius: '50% 50% 0 0 / 50% 50% 0 0',
        }} />
        {/* Coral bump mid */}
        <div style={{
          position: 'absolute', top: 0, left: '38%',
          width: '16px', height: `${(height + 20) * 0.92}px`,
          backgroundColor: topColor,
          borderRadius: '50% 50% 0 0 / 30% 30% 0 0',
        }} />
        {/* Coral bump mid-right */}
        <div style={{
          position: 'absolute', top: 0, left: '58%',
          width: '28px', height: `${(height + 20) * 0.78}px`,
          backgroundColor: topColor,
          borderRadius: '50% 50% 0 0 / 40% 40% 0 0',
        }} />
        {/* Coral bump right */}
        <div style={{
          position: 'absolute', top: 0, right: '14%',
          width: '20px', height: `${(height + 20) * 0.88}px`,
          backgroundColor: topColor,
          borderRadius: '50% 50% 0 0 / 35% 35% 0 0',
        }} />
        {/* Coral bump far right */}
        <div style={{
          position: 'absolute', top: 0, right: '5%',
          width: '32px', height: `${(height + 20) * 0.68}px`,
          backgroundColor: topColor,
          borderRadius: '50% 50% 0 0 / 50% 50% 0 0',
        }} />
        {/* Bubble dots */}
        {[12, 28, 45, 62, 78, 90].map((l, idx) => (
          <div key={idx} style={{
            position: 'absolute', bottom: '8px', left: `${l}%`,
            width: `${5 + (idx % 3) * 3}px`, height: `${5 + (idx % 3) * 3}px`,
            borderRadius: '50%',
            backgroundColor: bottomColor, opacity: 0.55,
          }} />
        ))}
      </div>
    );
  }

  // SEABED: layered sand/seabed silhouette
  if (waveStyle === 'seabed') {
    return (
      <div style={{ backgroundColor: bottomColor, overflow: 'hidden', height: `${height + 16}px`, position: 'relative', marginTop: '-1px' }}>
        {/* Sand dune 1 — organic wave */}
        <div style={{
          position: 'absolute', top: 0, left: '-5%', right: '-5%',
          height: '80%',
          backgroundColor: topColor,
          borderRadius: flip ? '45% 55% 0 0 / 60% 40% 0 0' : '0 0 45% 55% / 0 0 40% 60%',
          transform: 'scaleX(1.08)',
        }} />
        {/* Sand dune 2 — shifted */}
        <div style={{
          position: 'absolute', top: 0, left: '-8%', right: '-8%',
          height: '55%',
          backgroundColor: topColor,
          borderRadius: flip ? '55% 45% 0 0 / 40% 60% 0 0' : '0 0 55% 45% / 0 0 60% 40%',
          transform: 'scaleX(1.12)',
          opacity: 0.7,
        }} />
        {/* Pebble dots */}
        {[6, 22, 40, 55, 72, 85].map((l, idx) => (
          <div key={idx} style={{
            position: 'absolute', bottom: `${4 + (idx % 2) * 4}px`, left: `${l}%`,
            width: `${6 + (idx % 4) * 2}px`, height: `${4 + (idx % 3) * 2}px`,
            borderRadius: '50%',
            backgroundColor: topColor, opacity: 0.6,
          }} />
        ))}
      </div>
    );
  }

  // Default: dome
  if (flip) {
    return (
      <div style={{ backgroundColor: topColor, overflow: 'hidden', height: `${height}px`, marginBottom: '-1px' }}>
        <div style={{ height: '100%', backgroundColor: bottomColor, borderRadius: '60% 60% 0 0', transform: 'scaleX(1.15)' }} />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: bottomColor, overflow: 'hidden', height: `${height}px`, marginTop: '-1px' }}>
      <div style={{ height: '100%', backgroundColor: topColor, borderRadius: '0 0 60% 60%', transform: 'scaleX(1.15)' }} />
    </div>
  );
};

export default WaveDivider;
