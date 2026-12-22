import { useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import MobileCTA from "./MobileCTA";
import ScrollProgress from "@/components/ScrollProgress";
import FloatingActions from "@/components/FloatingActions";

const SiteLayout = () => {
  const { pathname } = useLocation();
  const prevPath = useRef(pathname);
  const hasNavigated = useRef(false);

  if (pathname !== prevPath.current) {
    hasNavigated.current = true;
    prevPath.current = pathname;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-clip">
      <ScrollProgress />
      <Header />
      <main
        key={pathname}
        className={`flex-1 pt-[72px] md:pt-[112px] overflow-x-clip${hasNavigated.current ? " animate-page-enter" : ""}`}
      >
        <Outlet />
      </main>
      <Footer />
      <MobileCTA />
      <FloatingActions />
    </div>
  );
};
export default SiteLayout;
