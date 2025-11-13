"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Package } from "lucide-react"
import { useState, useEffect } from "react"
import { storage } from "@/lib/storage"

export function StockAlerts() {
  const [alerts, setAlerts] = useState<any[]>([])

  useEffect(() => {
    const products = storage.getProducts()
    const criticalProducts = products
      .filter((p) => p.status === "critical" || p.status === "low")
      .map((p) => ({
        product: p.name,
        stock: p.stock,
        minimum: p.minimum,
        status: p.status,
      }))

    setAlerts(criticalProducts)
  }, [])

  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-orange-500" />
          Alertas de Estoque
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {alerts.length === 0 ? (
          <p className="text-muted-foreground text-center py-4">Nenhum alerta de estoque</p>
        ) : (
          alerts.map((alert, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <Package className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">{alert.product}</p>
                  <p className="text-xs text-muted-foreground">
                    Estoque: {alert.stock} | Mínimo: {alert.minimum}
                  </p>
                </div>
              </div>
              <Badge variant={alert.status === "critical" ? "destructive" : "secondary"}>
                {alert.status === "critical" ? "Crítico" : "Baixo"}
              </Badge>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
