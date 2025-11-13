"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AddProductModal } from "@/components/add-product-modal"
import { Edit, Plus, Search, Trash2, Loader2, AlertCircle } from "lucide-react"
import { productsApi } from "@/lib/api"

interface Product {
  id_produto: number
  descricao: string
  categoria: {
    nome_categoria: string
  }
  quantidade_estoque: number
  estoque_minimo: number
  valor?: number
  status_ativo: boolean
}

export function StockManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      setLoading(true)
      setError("")
      const response = await productsApi.getProducts()

      if (response.success && response.data) {
        setProducts(response.data)
      } else {
        setError(response.error || "Erro ao carregar produtos")
      }
    } catch (err) {
      console.error("Erro ao carregar produtos:", err)
      setError("Erro de conexão. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (product: Product) => {
    const status =
      product.quantidade_estoque === 0
        ? "critical"
        : product.quantidade_estoque < product.estoque_minimo
        ? "low"
        : "normal"

    switch (status) {
      case "critical":
        return <Badge variant="destructive">Crítico</Badge>
      case "low":
        return <Badge variant="secondary">Baixo</Badge>
      default:
        return <Badge variant="outline">Normal</Badge>
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.descricao.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || product.categoria.nome_categoria === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleDeleteProduct = async (id: number) => {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
      try {
        const response = await productsApi.deleteProduct(id.toString())

        if (response.success) {
          // Recarregar produtos após exclusão
          await loadProducts()
        } else {
          alert("Erro ao excluir produto: " + (response.error || "Erro desconhecido"))
        }
      } catch (err) {
        console.error("Erro ao excluir produto:", err)
        alert("Erro de conexão ao excluir produto")
      }
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle>Produtos em Estoque</CardTitle>
            <Button onClick={() => setIsModalOpen(true)} className="bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Produto
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span className="text-sm">{error}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={loadProducts}
                className="ml-auto"
              >
                Tentar Novamente
              </Button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filtrar por categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as categorias</SelectItem>
                <SelectItem value="Eletrônicos">Eletrônicos</SelectItem>
                <SelectItem value="Periféricos">Periféricos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            {loading ? (
              <div className="text-center py-8">
                <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                Carregando produtos...
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU</TableHead>
                    <TableHead>Produto</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Estoque</TableHead>
                    <TableHead>Preço</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id_produto}>
                      <TableCell className="font-mono text-xs font-bold text-primary">N/A</TableCell>
                      <TableCell className="font-medium">{product.descricao}</TableCell>
                      <TableCell>{product.categoria.nome_categoria}</TableCell>
                      <TableCell>
                        {product.quantidade_estoque} / {product.estoque_minimo}
                      </TableCell>
                      <TableCell>R$ {product.valor ? product.valor.toFixed(2) : "0.00"}</TableCell>
                      <TableCell>{getStatusBadge(product)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleDeleteProduct(product.id_produto)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-4">
            {loading ? (
              <div className="text-center py-8">
                <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                Carregando produtos...
              </div>
            ) : (
              filteredProducts.map((product) => (
                <Card key={product.id_produto}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-sm">{product.descricao}</h3>
                      {getStatusBadge(product)}
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Categoria: {product.categoria.nome_categoria}</p>
                      <p>
                        Estoque: {product.quantidade_estoque} / {product.estoque_minimo}
                      </p>
                      <p>Preço: R$ {product.valor ? product.valor.toFixed(2) : "0.00"}</p>
                      <p>SKU: N/A</p>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Edit className="h-4 w-4 mr-1" />
                        Editar
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700 bg-transparent"
                        onClick={() => handleDeleteProduct(product.id_produto)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <AddProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
