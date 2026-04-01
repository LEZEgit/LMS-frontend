import {
  Heart,
  HomeIcon,
  LogOutIcon,
  Moon,
  SettingsIcon,
  UserCircle,
} from "lucide-react"

import { ModeToggle } from "./DarkModeToggle"
import { SidebarTrigger } from "./ui/sidebar"

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between p-2">
      {/* left */}
      <SidebarTrigger variant="secondary" size="icon-lg" />
      {/* right */}
      <div className="flex items-center gap-4">
        <ModeToggle />
        <HomeIcon />
        {/*Theme change*/}
      </div>
    </nav>
  )
}

export default Navbar
