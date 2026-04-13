import { routes } from "@/lib/routes"
import { Link } from "react-router"

export const Index = () => {
  return (
    <div className="min-h-screen w-full p-10">
      <div className="sm:flex sm:flex-wrap sm:items-end sm:gap-2">
        <img src="/react-lab.svg" className="w-14 h-auto" />
        <h1 className="font-medium uppercase antialiased sm:text-3xl">
          React Lab
        </h1>
      </div>
      <nav className="p-4 sm:p-6">
        <ul className="sm:text-xl list-disc">
          {routes.map((r) => (
            <Link
              to={r.path}
              className="hover:text-rose-400 transition-all duration-200 ease-in-out"
            >
              <li>{r.label}</li>
            </Link>
          ))}
        </ul>
      </nav>
    </div>
  )
}
