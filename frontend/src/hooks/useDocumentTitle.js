import { useEffect } from 'react';

/**
 * Custom hook to set the document title
 * @param {string} title - The page title (will be appended with " | Richard Watches")
 */
export const useDocumentTitle = (title) => {
    useEffect(() => {
        const prevTitle = document.title;
        document.title = title ? `${title} | Richard Watches` : 'Richard Watches';

        return () => {
            document.title = prevTitle;
        };
    }, [title]);
};

export default useDocumentTitle;
