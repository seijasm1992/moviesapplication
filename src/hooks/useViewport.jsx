import { useState, useEffect } from 'react';

export const useViewport = () => {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleWindowResize = () => setWidth(window.innerWidth);

    window.addEventListener('resize', handleWindowResize);

    // Limpia el event listener cuando el componente se desmonta
    return () => window.removeEventListener('resize', handleWindowResize);
  }, []);

  // Devuelve el ancho actual
  return { width };
};
