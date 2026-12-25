
import { useSelector } from "react-redux";
import { Link, NavLink } from "react-router-dom";


export default function Footer() {
  const authStatus = useSelector((state)=> state.auth.auth)
  const navItems = [
    { name: "Home", path: "/",active:true },
    { name: "Create Post", path: "/create-post",active:authStatus },
    { name: "Dashboard", path: "/dashboard",active:authStatus },
    { name: "About Us", path: "/about",active:true },
  ];
  return (
    <footer className="w-full border-t border-border bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand Logo (Uses Link) */}
          <Link
            to="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight transition-opacity hover:opacity-80"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              {/* Replace with your SVG or Lucide icon */}
              <span className="text-sm font-extrabold">B</span>
            </div>
            <span>BrandName</span>
          </Link>

          {/* Navigation Links (Uses NavLink for active route styling) */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
            {navItems.map((item) => 
            {  if(item.active){
                return ( <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `transition-colors hover:text-foreground ${
                    isActive
                      ? "font-semibold text-foreground underline underline-offset-4"
                      : "text-muted-foreground"
                  }`
                }
              >
                {item.name}
              </NavLink>)
            }
            

              }
            )}
          </nav>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} BrandName. All rights reserved.</p>
          <div className="flex gap-4">
            <Link
              to="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
