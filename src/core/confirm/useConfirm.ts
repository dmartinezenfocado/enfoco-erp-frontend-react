import { useContext } from 'react';
import { ConfirmContext, type ConfirmContextValue } from './confirmContext';

export function useConfirm(): ConfirmContextValue['confirm'] {
  const ctx = useContext(ConfirmContext);
  if (!ctx) {
    throw new Error('useConfirm must be used within a ConfirmProvider.');
  }
  return ctx.confirm;
}

