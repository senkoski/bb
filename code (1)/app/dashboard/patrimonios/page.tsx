"use client"

import { PatrimonyRequests } from "@/components/patrimony-requests"
import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import type { User } from "@/lib/storage"

export default function PatrimoniosPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [canApprove, setCanApprove] = useState(false)

  useEffect(() => {
    const user = storage.getCurrentUser()
    setCurrentUser(user)

    if (user) {
      setCanApprove(user.role === "admin" || user.role === "manager")
    }
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Requisições de Patrimônio</h1>
        <p className="text-muted-foreground mt-1">
          {canApprove ? "Gerencie e aprove requisições de patrimônio" : "Crie requisições de patrimônio"}
        </p>
      </div>
      <PatrimonyRequests canApprove={canApprove} userRole={currentUser?.role || "user"} />
    </div>
  )
}
