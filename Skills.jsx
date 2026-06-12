
import { Navbar } from './Navbar';
import { CustomCursor } from './CustomCursor';

export const Layout = ({ children }) => {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="w-full min-h-screen">
        {children}
      </main>
    </>
  );
};
