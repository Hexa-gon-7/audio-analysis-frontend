'use client';
import { useRef } from 'react';

/**
 * Stabilizes a Firebase reference or query to prevent unnecessary re-renders
 * when using them as dependencies in useEffect hooks (like in useCollection).
 */
export function useMemoFirebase<T>(factory: () => T, deps: React.DependencyList): T {
  const ref = useRef<T>(null as any);
  const depsRef = useRef<React.DependencyList>(deps);

  const changed = !depsRef.current || deps.length !== depsRef.current.length || deps.some((dep, i) => dep !== depsRef.current[i]);

  if (changed || ref.current === null) {
    ref.current = factory();
    depsRef.current = deps;
  }

  return ref.current;
}
