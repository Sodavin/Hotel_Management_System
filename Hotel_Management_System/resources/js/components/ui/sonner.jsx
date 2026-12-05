import { useFlashToast } from '@/hooks/use-flash-toast';
import { useAppearance } from '@/hooks/use-appearance';
import { Toaster as Sonner } from 'sonner';
function Toaster({ ...props }) {
    const { appearance } = useAppearance();
    useFlashToast();
    return (<Sonner theme={/** @type {'system' | 'light' | 'dark'} */ (appearance)} className="toaster group" position="bottom-right" style={/** @type {import('react').CSSProperties} */ ({
            '--normal-bg': 'var(--popover)',
            '--normal-text': 'var(--popover-foreground)',
            '--normal-border': 'var(--border)',
        })} {...props}/>);
}
export { Toaster };
