import React from 'react';

interface GradientTextProps {
  children: React.ReactNode;
  colors: string[];
  animationSpeed?: number;
  showBorder?: boolean;
  className?: string;
}

const GradientText: React.FC<GradientTextProps> = ({
  children,
  colors,
  animationSpeed = 4,
  showBorder = false,
  className = '',
}) => {
  const gradientColors = colors.join(', ');

  return (
    <span
      className={`inline-block ${className}`}
      style={{
        backgroundImage: `linear-gradient(45deg, ${gradientColors})`,
        backgroundSize: '400% 400%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
        animation: `gradientAnimation ${animationSpeed}s ease-in-out infinite`,
        border: showBorder ? '1px solid transparent' : 'none',
        // Performance optimizations
        willChange: 'background-position',
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden',
      }}
    >
      <style>{`
        @keyframes gradientAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
      {children}
    </span>
  );
};

export default React.memo(GradientText);