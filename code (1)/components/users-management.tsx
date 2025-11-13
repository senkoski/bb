"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AddUserModal } from "@/components/add-user-modal"
import { Edit, Plus, Search, Trash2, Shield, Eye, Check, X, Loader2, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { usersApi } from "@/lib/api"

const roles = {
  admin: { label: "Administrador", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
  manager: { label: "Gerente", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
  user: { label: "Usuário", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
}

const rolePermissions = {
  admin: {
    dashboard: { view: true, edit: true },
    estoque: { view: true, edit: true, delete: true, criar: true },
    patrimonios: { view: true, edit: true, delete: true, criar: true, aprovar: true },
    movimentacoes: { view: true, edit: true, criar: true },
    categorias: { view: true, edit: true, delete: true, criar: true },
    fiscal: { view: true, edit: true, delete: true, criar: true },
    empresas: { view: true, edit: true, delete: true, criar: true },
    relatorios: { view: true, export: true, advanced: true },
    usuarios: { view: true, edit: true, delete: true, criar: true },
    configuracoes: { view: true, edit: true, aplicar: true },
    permissoes: { view: true, edit: true, criar: true },
  },
  manager: {
    dashboard: { view: true, edit: false },
    estoque: { view: true, edit: true, delete: false, criar: true },
    patrimonios: { view: true, edit: true, delete: false, criar: true, aprovar: true },
    movimentacoes: { view: true, edit: true, criar: true },
    categorias: { view: true, edit: false, delete: false, criar: false },
    fiscal: { view: true, edit: false, delete: false, criar: false },
    empresas: { view: true, edit: false, delete: false, criar: false },
    relatorios: { view: true, export: true, advanced: false },
    usuarios: { view: true, edit: false, delete: false, criar: false },
    configuracoes: { view: true, edit: false, aplicar: false },
    permissoes: { view: false, edit: false, criar: false },
  },
  user: {
    dashboard: { view: true, edit: false },
    estoque: { view: true, edit: false, delete: false, criar: false },
    patrimonios: { view: true, edit: false, delete: false, criar: true, aprovar: false },
    movimentacoes: { view: true, edit: false, criar: true },
    categorias: { view: true, edit: false, delete: false, criar: false },
    fiscal: { view: true, edit: false, delete: false, criar: false },
    empresas: { view: false, edit: false, delete: false, criar: false },
    relatorios: { view: true, export: false, advanced: false },
    usuarios: { view: false, edit: false, delete: false, criar: false },
    configuracoes: { view: true, edit: false, aplicar: false },
    permissoes: { view: false, edit: false, criar: false },
  },
}

interface User {
  id_usuario: number
  nome: string
  email: string
  senha?: string
  cargo: string
  status: "ativo" | "inativo"
  departamento: string
  telefone?: string
  ultimo_acesso?: string
  data_criacao: string
  id_empresa: number
  id_cargo?: number
  id_permissao?: number
}

export function UsersManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await usersApi.getUsers()
      setUsers(response.data || [])
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao carregar usuários")
      console.error("Erro ao carregar usuários:", err)
    } finally {
      setLoading(false)
    }
  }

  const getRoleBadge = (role: string) => {
    // Map backend role names to frontend role keys
    const roleMapping: { [key: string]: keyof typeof roles } = {
      'Administrador': 'admin',
      'Gerente': 'manager',
      'Usuário': 'user',
      'admin': 'admin',
      'manager': 'manager',
      'user': 'user'
    }

    const mappedRole = roleMapping[role] || 'user'
    const roleInfo = roles[mappedRole]
    return <Badge className={roleInfo.color}>{roleInfo.label}</Badge>
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ativo":
      case "active":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Ativo</Badge>
      case "inativo":
      case "inactive":
        return <Badge variant="secondary">Inativo</Badge>
      default:
        return <Badge variant="outline">Desconhecido</Badge>
    }
  }

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este usuário?")) return

    try {
      await usersApi.updateUser(id, { status_ativo: false })
      await loadUsers()
    } catch (err: any) {
      setError(err.response?.data?.message || "Erro ao excluir usuário")
      console.error("Erro ao excluir usuário:", err)
    }
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "all" || user.cargo === roleFilter
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  return (
    <div className="space-y-6">
      <Card className="bg-card">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Usuários do Sistema
            </CardTitle>
            <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Adicionar Usuário
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Buscar usuários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-background"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-40 bg-background">
                <SelectValue placeholder="Cargo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os cargos</SelectItem>
                <SelectItem value="admin">Administrador</SelectItem>
                <SelectItem value="manager">Gerente</SelectItem>
                <SelectItem value="user">Usuário</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-32 bg-background">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="active">Ativo</SelectItem>
                <SelectItem value="inactive">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin" />
              <span className="ml-2">Carregando usuários...</span>
            </div>
          ) : error ? (
            <Alert className="border-red-200 bg-red-50 dark:bg-red-950/20">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800 dark:text-red-400">
                {error}
              </AlertDescription>
            </Alert>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Usuário</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Departamento</TableHead>
                      <TableHead>Cargo</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id_usuario}>
                        <TableCell className="font-medium">{user.nome}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                        <TableCell>{user.departamento}</TableCell>
                        <TableCell>{getRoleBadge(user.cargo as keyof typeof roles)}</TableCell>
                        <TableCell className="text-sm">{user.telefone || "N/A"}</TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteUser(user.id_usuario.toString())}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4">
                {filteredUsers.map((user) => (
                  <Card key={user.id_usuario} className="bg-card">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-medium">{user.nome}</h3>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                        {getStatusBadge(user.status)}
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Departamento:</span>
                          <span>{user.departamento}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Cargo:</span>
                          {getRoleBadge(user.cargo as keyof typeof roles)}
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Telefone:</span>
                          <span>{user.telefone || "N/A"}</span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Eye className="h-4 w-4 mr-1" />
                          Ver
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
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

      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Permissões Detalhadas por Cargo
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Administrador */}
          <div className="border rounded-lg p-4 space-y-3 bg-card">
            <h3 className="font-semibold text-red-600 dark:text-red-400 text-lg">Administrador</h3>
            <p className="text-sm text-muted-foreground mb-4">Acesso total a todas as funcionalidades do sistema</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(rolePermissions.admin).map(([module, perms]) => (
                <div key={module} className="flex items-start gap-2 p-2 bg-red-50 dark:bg-red-950/20 rounded">
                  <Check className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="font-medium text-sm capitalize">
                      {module === "movimentacoes"
                        ? "Movimentações"
                        : module === "permissoes"
                          ? "Permissões"
                          : module === "configuracoes"
                            ? "Configurações"
                            : module.charAt(0).toUpperCase() + module.slice(1)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {Object.entries(perms)
                        .filter(([, val]) => val)
                        .map(([perm]) => perm)
                        .join(", ")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gerente */}
          <div className="border rounded-lg p-4 space-y-3 bg-card">
            <h3 className="font-semibold text-blue-600 dark:text-blue-400 text-lg">Gerente</h3>
            <p className="text-sm text-muted-foreground mb-4">Acesso a gestão operacional e aprovação de pedidos</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(rolePermissions.manager).map(([module, perms]) => {
                const hasAccess = Object.values(perms).some((v) => v)
                return (
                  <div
                    key={module}
                    className={`flex items-start gap-2 p-2 rounded ${hasAccess ? "bg-blue-50 dark:bg-blue-950/20" : "bg-muted/30"}`}
                  >
                    {hasAccess ? (
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="font-medium text-sm capitalize">
                        {module === "movimentacoes"
                          ? "Movimentações"
                          : module === "permissoes"
                            ? "Permissões"
                            : module === "configuracoes"
                              ? "Configurações"
                              : module.charAt(0).toUpperCase() + module.slice(1)}
                      </div>
                      {hasAccess && (
                        <div className="text-xs text-muted-foreground">
                          {Object.entries(perms)
                            .filter(([, val]) => val)
                            .map(([perm]) => perm)
                            .join(", ")}
                        </div>
                      )}
                      {!hasAccess && <div className="text-xs text-muted-foreground">Sem acesso</div>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Usuário */}
          <div className="border rounded-lg p-4 space-y-3 bg-card">
            <h3 className="font-semibold text-green-600 dark:text-green-400 text-lg">Usuário</h3>
            <p className="text-sm text-muted-foreground mb-4">Acesso limitado a funcionalidades básicas</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(rolePermissions.user).map(([module, perms]) => {
                const hasAccess = Object.values(perms).some((v) => v)
                return (
                  <div
                    key={module}
                    className={`flex items-start gap-2 p-2 rounded ${hasAccess ? "bg-green-50 dark:bg-green-950/20" : "bg-muted/30"}`}
                  >
                    {hasAccess ? (
                      <Check className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="font-medium text-sm capitalize">
                        {module === "movimentacoes"
                          ? "Movimentações"
                          : module === "permissoes"
                            ? "Permissões"
                            : module === "configuracoes"
                              ? "Configurações"
                              : module.charAt(0).toUpperCase() + module.slice(1)}
                      </div>
                      {hasAccess && (
                        <div className="text-xs text-muted-foreground">
                          {Object.entries(perms)
                            .filter(([, val]) => val)
                            .map(([perm]) => perm)
                            .join(", ")}
                        </div>
                      )}
                      {!hasAccess && <div className="text-xs text-muted-foreground">Sem acesso</div>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <AddUserModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
