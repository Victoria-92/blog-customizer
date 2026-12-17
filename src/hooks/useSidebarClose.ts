import { useEffect } from 'react';

import type { Dispatch, RefObject, SetStateAction } from 'react';

export const useSidebarClose = (
  rootRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  setOpen: Dispatch<SetStateAction<boolean>>
): void => {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleMouseDown = (event: MouseEvent): void => {
      const { target } = event;
      if (target instanceof Node && !rootRef.current?.contains(target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);

    return (): void => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, rootRef, setOpen]);
};
