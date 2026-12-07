import { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { uiActions } from './uiSlice.js';

// A scoped UI value is discarded when its owning component unmounts.
export function useReduxState(key, initialValue) {
  const initial = useRef();
  if (!initial.current) initial.current = { value: typeof initialValue === 'function' ? initialValue() : initialValue };
  const dispatch = useDispatch();
  const store = useStore();
  const value = useSelector((state) => Object.hasOwn(state.ui, key) ? state.ui[key] : initial.current.value);
  const setValue = useCallback((next) => {
    const ui = store.getState().ui;
    const current = Object.hasOwn(ui, key) ? ui[key] : initial.current.value;
    dispatch(uiActions.setValue({ key, value: typeof next === 'function' ? next(current) : next }));
  }, [dispatch, key, store]);
  useEffect(() => () => { dispatch(uiActions.clearValue(key)); }, [dispatch, key]);
  return [value, setValue];
}
