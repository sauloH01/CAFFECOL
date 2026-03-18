import { useToast as useToastProvider } from '@/components/ui/ToastProvider';

export function useToast() {
  return useToastProvider();
}
