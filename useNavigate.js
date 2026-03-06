import { useApp } from '../context/AppContext';

export function useNavigate() {
  const { dispatch } = useApp();
  return (page, data) => dispatch({ type: 'SET_PAGE', page, data: data || null });
}