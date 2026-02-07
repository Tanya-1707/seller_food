import { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};
const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <div>
        <div className="g-sidenav-show ">
          <main className="main-content position-relative">
            <div>
              {children}
              <footer className="footer pt-5 ">
                <div className="  w-100 bg-white">
                  <div className=" mx-auto">
                    <div className="copyright text-center text-sm text-muted text-lg-start">
                      {/* <Footer /> */}
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Layout;
