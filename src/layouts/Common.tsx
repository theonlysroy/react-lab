import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Outlet } from "react-router"

export const Common = () => {
  return (
    <div className="container min-h-screen">
      <Link to={"/"}>
        <header className="w-fit flex flex-wrap gap-2 hover:text-rose-500 cursor-pointer transition-colors duration-200 group">
          <span className="group-hover:-translate-x-1.5 transition-transform duration-200 ease-in-out">
            <ArrowLeft className="" />
          </span>
          <span>Home</span>
        </header>
      </Link>
      <main className="w-full mt-10">
        <Outlet />
      </main>
    </div>
  )
}
