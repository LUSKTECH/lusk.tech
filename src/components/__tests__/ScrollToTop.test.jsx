import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import ScrollToTop from '../ScrollToTop';
import { useEffect } from 'react';

// Create a spy on globalThis.scrollTo
let scrollToSpy;

const TestComponent = () => {
    const navigate = useNavigate();
    
    useEffect(() => {
        // Trigger navigation after mount
        const timer = setTimeout(() => {
            navigate('/test');
        }, 100);
        return () => clearTimeout(timer);
    }, [navigate]);
    
    return <div>Test</div>;
};

describe('ScrollToTop', () => {
    beforeEach(() => {
        scrollToSpy = vi.spyOn(globalThis, 'scrollTo').mockImplementation(() => {
            /* Mock: scroll behavior for testing */
        });
    });

    afterEach(() => {
        scrollToSpy.mockRestore();
    });

    it('scrolls to top on mount', () => {
        render(
            <BrowserRouter>
                <ScrollToTop />
            </BrowserRouter>
        );
        
        expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
    });

    it('scrolls to top on route change', async () => {
        render(
            <BrowserRouter>
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<TestComponent />} />
                    <Route path="/test" element={<div>Test Page</div>} />
                </Routes>
            </BrowserRouter>
        );
        
        // Should be called at least twice (initial + navigation)
        await waitFor(() => {
            expect(scrollToSpy.mock.calls.length).toBeGreaterThanOrEqual(2);
        }, { timeout: 4000 });
    });

    it('renders nothing', () => {
        const { container } = render(
            <BrowserRouter>
                <ScrollToTop />
            </BrowserRouter>
        );
        
        expect(container.firstChild).toBeNull();
    });
});
