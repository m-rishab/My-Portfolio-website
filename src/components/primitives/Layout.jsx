import { forwardRef } from 'react';

export const Container = forwardRef(function Container(
  { children, className = '', size = 'default', ...props },
  ref
) {
  const maxW =
    size === 'narrow'
      ? 'max-w-4xl'
      : size === 'wide'
      ? 'max-w-7xl'
      : 'max-w-6xl';

  return (
    <div
      ref={ref}
      className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${maxW} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

export const Section = forwardRef(function Section(
  { id, children, className = '', ...props },
  ref
) {
  return (
    <section
      ref={ref}
      id={id}
      className={`relative py-16 sm:py-24 md:py-32 ${className}`}
      {...props}
    >
      {children}
    </section>
  );
});
