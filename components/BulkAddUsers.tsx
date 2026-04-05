"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ViewState, UserEntry } from "./BulkAddition/types"
import { DropdownContent } from "./BulkAddition/DropdownContent"
import { FileUploadContent } from "./BulkAddition/FileUploadContent"
import { ManualUploadContent } from "./BulkAddition/ManualUploadContent"
import { UploadingContent } from "./BulkAddition/UploadingContent"

const createNewUser = (): UserEntry => ({
  id: Math.random().toString(36).substring(7),
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  role: "READER",
  isQueued: false,
  isEditing: false,
})

export default function AddUsersInBulk() {
  const [viewState, setViewState] = useState<ViewState>("idle")
  const [users, setUsers] = useState<UserEntry[]>([createNewUser()])
  const [currentIndex, setCurrentIndex] = useState(0)

  const containerRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        if (viewState === "open" || viewState === "file_upload") {
          setViewState("idle")
        }
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [viewState])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleOptionClick = async (
    e: React.MouseEvent,
    type: "file" | "manual"
  ) => {
    e.stopPropagation()

    if (type === "file") {
      setViewState("file_upload")
      return
    }

    if (type === "manual") {
      setUsers([createNewUser()])
      setCurrentIndex(0)
      setViewState("manual_upload")
      return
    }

    setViewState("uploading")

    // --- REMOVE THIS BLOCK LATER (Simulated delay) ---
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setViewState("idle")
    }, 4000)
    // -------------------------------------------------
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setViewState("uploading")

      // --- REMOVE THIS BLOCK LATER (Simulated delay) ---
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        setViewState("idle")
      }, 4000)
      // -------------------------------------------------

      // --- ADD YOUR FILE UPLOAD LOGIC HERE ---
      // const file = e.target.files[0]
      // const formData = new FormData()
      // formData.append('file', file)
      // fetch('/api/upload', { method: 'POST', body: formData })
      // ...
    }
  }

  const handleAddUsersSubmit = async () => {
    const queuedUsers = users.filter((u) => u.isQueued)
    if (queuedUsers.length === 0) return

    setViewState("uploading")

    // --- REMOVE THIS BLOCK LATER (Simulated delay) ---
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setViewState("idle")
    }, 4000)
    // -------------------------------------------------

    // --- ADD YOUR BACKEND LOGIC HERE ---
    /*
    try {
      const payload = queuedUsers.map(u => ({
        firstName: u.firstName,
        lastName: u.lastName,
        email: u.email,
        password: u.password,
        role: u.role
      }))
      // const response = await fetch('/api/users/bulk', { 
      //   method: 'POST', 
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload) 
      // });
      // if (response.ok) {
      //   setViewState('idle'); 
      // }
    } catch (error) {
      // Handle error
    }
    */
    // -----------------------------------
  }

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation()

    // --- REMOVE THIS LINE LATER (Clears the simulated delay) ---
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    // ------------------------------------------------------------

    setViewState("idle")
  }

  const currentUser = users[currentIndex] || createNewUser()

  const updateCurrent = (updates: Partial<UserEntry>) => {
    setUsers((prev) => {
      const newUsers = [...prev]
      newUsers[currentIndex] = { ...newUsers[currentIndex], ...updates }
      return newUsers
    })
  }

  const isCurrentValid = () => {
    return (
      currentUser.firstName.trim() !== "" &&
      currentUser.lastName.trim() !== "" &&
      currentUser.email.trim() !== "" &&
      currentUser.password.trim() !== ""
    )
  }

  const handleDeleteCurrent = () => {
    if (users.length === 1) {
      setUsers([createNewUser()])
    } else {
      const newUsers = users.filter((_, i) => i !== currentIndex)
      setUsers(newUsers)
      if (currentIndex >= newUsers.length) {
        setCurrentIndex(newUsers.length - 1)
      }
    }
  }

  const handleAddToQueue = () => {
    if (!isCurrentValid()) return
    setUsers((prev) => {
      const newUsers = [...prev]
      newUsers[currentIndex] = {
        ...newUsers[currentIndex],
        isQueued: true,
        isEditing: false,
      }
      return [...newUsers, createNewUser()]
    })
    setCurrentIndex(users.length)
  }

  const isOpen = viewState === "open"
  const isUploading = viewState === "uploading"
  const isFileUpload = viewState === "file_upload"
  const isManualUpload = viewState === "manual_upload"

  const isFormDisabled = currentUser.isQueued && !currentUser.isEditing
  const canSubmit =
    users.filter((u) => u.isQueued).length > 0 &&
    !users.some((u) => u.isEditing)

  return (
    <div className="relative flex items-center justify-center bg-background p-4">
      <AnimatePresence>
        {(isOpen || isFileUpload || isManualUpload) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/20 backdrop-blur-[2px]"
            onClick={() => {
              if (!isManualUpload) setViewState("idle")
            }}
          />
        )}
      </AnimatePresence>
      <motion.div
        ref={containerRef}
        layout
        animate={{
          // This ensures it never exceeds 95% of the screen width on mobile
          width: isManualUpload
            ? "min(520px, 95vw)"
            : isFileUpload
              ? "min(320px, 90vw)"
              : isOpen
                ? 240
                : 140,

          height: isManualUpload
            ? "min(560px, 80vh)" // Also cap height so it doesn't bury the "Add" button
            : isFileUpload
              ? 320
              : isOpen
                ? 164
                : 44,
          borderRadius: isOpen || isFileUpload || isManualUpload ? 16 : 12,
          zIndex:
            isOpen || isUploading || isFileUpload || isManualUpload ? 50 : 10,
        }}
        style={{ transformOrigin: "top right" }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className={`absolute top-0 md:top-[-5px] md:right-0 overflow-hidden border border-border bg-card shadow-sm ${viewState === "idle" ? "cursor-pointer transition-colors hover:bg-accent/50" : ""}`}
        onClick={() => viewState === "idle" && setViewState("open")}
      >
        {/* The + / Separator */}
        <motion.div
          animate={{
            top: isOpen ? 36 : 21,
            left: isOpen ? 16 : 24,
            width: isOpen ? 208 : 14,
            height: isOpen ? 1 : 2,
            opacity:
              isUploading || isFileUpload || isManualUpload
                ? 0
                : isOpen
                  ? 0.2
                  : 1,
          }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="absolute origin-left rounded-full bg-foreground"
        />
        <motion.div
          animate={{
            top: isOpen ? 36 : 14,
            left: isOpen ? 16 : 30,
            width: 2,
            height: isOpen ? 0 : 16,
            opacity:
              isUploading || isFileUpload || isManualUpload
                ? 0
                : isOpen
                  ? 0
                  : 1,
          }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="absolute origin-top rounded-full bg-foreground"
        />

        {/* Text */}
        <motion.div
          animate={{
            top: isOpen ? 12 : 12,
            left: isOpen ? 16 : 46,
            scale: isOpen ? 0.85 : 1,
            opacity:
              isUploading || isFileUpload || isManualUpload
                ? 0
                : isOpen
                  ? 0.7
                  : 1,
          }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="absolute origin-top-left text-sm font-medium whitespace-nowrap text-foreground"
        >
          Add users
        </motion.div>

        {/* Dropdown Content */}
        <AnimatePresence>
          {isOpen && <DropdownContent handleOptionClick={handleOptionClick} />}
        </AnimatePresence>

        {/* File Upload State Content */}
        <AnimatePresence>
          {isFileUpload && (
            <FileUploadContent
              setViewState={setViewState}
              handleFileUpload={handleFileUpload}
            />
          )}
        </AnimatePresence>

        {/* Manual Upload State Content */}
        <AnimatePresence>
          {isManualUpload && (
            <ManualUploadContent
              setViewState={setViewState}
              users={users}
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
              currentUser={currentUser}
              updateCurrent={updateCurrent}
              isCurrentValid={isCurrentValid}
              handleDeleteCurrent={handleDeleteCurrent}
              handleAddToQueue={handleAddToQueue}
              handleAddUsersSubmit={handleAddUsersSubmit}
              isFormDisabled={isFormDisabled}
              canSubmit={canSubmit}
            />
          )}
        </AnimatePresence>

        {/* Uploading State Content */}
        <AnimatePresence>
          {isUploading && <UploadingContent handleCancel={handleCancel} />}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
