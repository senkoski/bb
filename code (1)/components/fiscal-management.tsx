"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Download, FileText, Search, Upload } from "lucide-react"
import { storage, type Invoice } from "@/lib/storage"
import { useToast } from "@/hooks/use-toast"

export function FiscalManagement() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const { toast } = useToast()

  useEffect(() => {
    const loadInvoices = () => {
      const storedInvoices = storage.getInvoices()
      setInvoices(storedInvoices)
      setLoading(false)
    }

    loadInvoices()

    const interval = setInterval(loadInvoices, 2000)
    return () => clearInterval(interval)
  }, [])

  const handleXMLUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.name.endsWith(".xml")) {
      toast({
        title: "Erro",
        description: "Por favor, selecione um arquivo XML válido",
        variant: "destructive",
      })
      return
    }

    const invoice = await storage.parseAndSaveXML(file)

    if (invoice) {
      setInvoices([invoice, ...invoices])
      toast({
        title: "Sucesso",
        description: "Nota fiscal importada com sucesso!",
      })
    } else {
      toast({
        title: "Erro",
        description: "Erro ao processar o arquivo XML",
        variant: "destructive",
      })
    }
  }

  const handleDownloadXML = (invoice: Invoice) => {
    if (!invoice.xml) {
      toast({
        title: "Aviso",
        description: "XML não disponível para esta nota fiscal",
        variant: "destructive",
      })
      return
    }

    storage.downloadXML(invoice)
    toast({
      title: "Download iniciado",
      description: `Baixando NF-${invoice.number}.xml`,
    })
  }

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch =
      invoice.number.includes(searchTerm) || invoice.supplierName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = typeFilter === "all" || invoice.type === typeFilter
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Importar Nota Fiscal (XML)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Input type="file" accept=".xml" onChange={handleXMLUpload} className="flex-1" />
            <p className="text-sm text-muted-foreground">Selecione um arquivo XML de NF-e ou NFC-e</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Buscar por número, fornecedor..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Notas Fiscais
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {loading ? (
            <div className="text-center py-8">Carregando notas fiscais...</div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Buscar por número ou fornecedor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="NF-e">NF-e</SelectItem>
                    <SelectItem value="NFC-e">NFC-e</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Número</TableHead>
                      <TableHead>Fornecedor</TableHead>
                      <TableHead>Data</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredInvoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-blue-600" />
                            {invoice.type}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{invoice.number}</TableCell>
                        <TableCell>{invoice.supplierName}</TableCell>
                        <TableCell>{new Date(invoice.date).toLocaleDateString("pt-BR")}</TableCell>
                        <TableCell>{invoice.value}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDownloadXML(invoice)}
                              disabled={!invoice.xml}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="md:hidden space-y-4">
                {filteredInvoices.map((invoice) => (
                  <Card key={invoice.id}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-blue-600" />
                          <span className="font-medium text-sm">
                            {invoice.type} {invoice.number}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>Fornecedor: {invoice.supplierName}</p>
                        <p>Data: {new Date(invoice.date).toLocaleDateString("pt-BR")}</p>
                        <p>Valor: {invoice.value}</p>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadXML(invoice)}
                          disabled={!invoice.xml}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          XML
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
