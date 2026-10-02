import { useRef, useCallback } from 'react';

export function Card({
  children,
  className = '',
  spotlight = true,
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null);

  const handlePointerMove = useCallback((e) => {
    if (!spotlight || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  }, [spotlight]);

  return (
    <Component
      ref={cardRef}
      onPointerMove={spotlight ? handlePointerMove : undefined}
      className={`spotlight-card ${className}`}
      {...props}
    >
      <div className="relative z-10 h-full w-full">{children}</div>
    </Component>
  );
}
