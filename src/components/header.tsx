"use client"

import { signOut } from "next-auth/react"
import { LogOut } from "lucide-react"

export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-end px-8">
      <button 
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="text-gray-500 hover:text-gray-700 flex items-center gap-2 text-sm font-medium"
      >
        <LogOut className="h-4 w-4" />
        Log out
      </button>
    </header>
  )
}
