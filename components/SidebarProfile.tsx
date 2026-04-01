"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Settings, User, LogOut, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"

export function SidebarProfile() {
  const [isOpen, setIsOpen] = useState(false)

  const user = {
    name: "LEZE",
    email: "root@app.com",
    role: "ROOT_ADMIN", // Match with types: "READER" | "ADMIN" | "ROOT_ADMIN"
  }

  // We are using Tailwind text utility colors that adapt perfectly.
  const ROLE_COLOR_MAP: Record<string, string> = {
    READER: "bg-muted text-green-500",
    ADMIN: "bg-muted text-sky-500",
    ROOT_ADMIN: "bg-muted text-blue-500",
  }
  const roleColor = ROLE_COLOR_MAP[user.role] || ROLE_COLOR_MAP.READER

  return (
    <motion.div
      layout
      // 1. Changed to use --color-sidebar & --color-sidebar-border
      className="flex w-full cursor-pointer flex-col overflow-hidden border border-sidebar-border bg-sidebar text-sidebar-foreground shadow-sm"
      onClick={() => setIsOpen(!isOpen)}
      initial={false}
      animate={{
        borderRadius: isOpen ? "24px" : "32px",
      }}
      transition={{ type: "spring", bounce: 0, duration: 0.4 }}
    >
      {/* Top Section */}
      <motion.div
        layout="position"
        className="flex h-16 shrink-0 items-center justify-between p-2"
      >
        <div className="flex items-center gap-3">
          {/* Avatar frame changed to match sidebar border/accent */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-sidebar-border bg-sidebar-accent">
            <Avatar className="h-10 w-10 rounded-full border-2 border-white">
              <AvatarImage src="https://avatars.githubusercontent.com/u/153212817" />
              <AvatarFallback>
                <User className="h-5 w-5 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-sm leading-none font-medium">
              {user.name}
            </span>
            <span className="mt-1.5 text-xs text-muted-foreground">
              {user.email}
            </span>
          </div>
        </div>

        {/* Settings button hover adapts dynamically to --color-sidebar-accent */}
        <div className="mr-1 flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-sidebar-accent">
          <motion.div
            animate={{ rotate: isOpen ? 360 : 0 }}
            transition={{ type: "spring", bounce: 0, duration: 1.0 }}
          >
            <Settings className="h-5 w-5 text-muted-foreground" />
          </motion.div>
        </div>
      </motion.div>

      {/* Expanded Section */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.6 }}
            className="px-3"
          >
            {/* 2. All inner buttons now use --color-sidebar-accent on hover */}
            <div className="grid grid-cols-2 gap-2 pt-1 pb-3">
              <button className="flex items-center justify-center gap-2 rounded-xl border border-sidebar-border bg-sidebar-accent/50 py-3 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent">
                <User className="h-4 w-4" />
                Profile
              </button>

              <button
                className={`flex items-center justify-center gap-2 rounded-xl border border-sidebar-border bg-sidebar-accent/50 py-3 text-sm font-medium transition-colors hover:bg-sidebar-accent ${roleColor}`}
              >
                {user.role}
              </button>

              <button className="flex items-center justify-center gap-2 rounded-xl border border-sidebar-border bg-sidebar-accent/50 py-3 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent">
                <MoreHorizontal className="h-4 w-4" />
                Random
              </button>

              {/* Uses your theme's destructive color mapping directly */}
              <button className="flex items-center justify-center gap-2 rounded-xl border border-sidebar-border bg-sidebar-accent/50 py-3 text-sm text-destructive transition-colors hover:bg-sidebar-accent hover:text-destructive/80">
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
