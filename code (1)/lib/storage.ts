// Sistema de armazenamento local para simular banco de dados
export interface User {
  id: string
  name: string
  email: string
  password: string
  role: "admin" | "manager" | "user"
  status: "active" | "inactive"
  department: string
  phone?: string
  lastAccess: string
  avatar?: string
  createdAt: string
  updatedAt?: string
  companyId: string
  cargoId?: string
  permissionId?: string
}

export interface Product {
  id: string
  name: string
  category: string
  sku: string // Adicionado código SKU
  stock: number
  minimum: number
  maximum?: number
  price: string
  description?: string
  status: "normal" | "low" | "critical"
  createdAt: string
  updatedAt: string
  companyId: string
  status_ativo: boolean
  valor?: number
}

export interface Supplier {
  id: string
  name: string
  companyId: string
  cnpj?: string
  email?: string
  phone?: string
  localizacao?: string
  bairro?: string
  endereco?: string
  numero?: string
  complemento?: string
  cep?: string
  estado?: string
  cidade?: string
  status: "active" | "inactive"
  createdAt: string
}

export interface Invoice {
  id: string
  number: string
  type: "NF-e" | "NFC-e" | "CT-e"
  date: string
  value: string
  supplierName: string
  supplierCnpj?: string
  serie?: string
  xml?: string
  observations?: string
  createdAt: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "warning" | "error" | "success"
  read: boolean
  createdAt: string
}

export interface Activity {
  id: string
  action: string
  description: string
  time: string
  icon: string
  color: string
  userId: string
}

export interface Company {
  id: string
  name: string
  cnpj: string
  email: string
  phone: string
  estado: string
  cidade: string
  cep: string
  bairro: string
  endereco: string
  numero: string
  referencia?: string
  complemento?: string
  logo?: string
  createdAt: string
  statusAtivo: boolean
}

export interface PatrimonyRequest {
  id: string
  companyId: string
  userId: string
  userName: string
  type: "Requisicao" | "Transferencia" | "Manutencao" | "Descarte"
  title: string
  description: string
  categoryId?: string
  productId?: string
  quantity: number
  priority: "baixa" | "media" | "alta" | "urgente"
  status: "aberto" | "em_andamento" | "aprovado" | "rejeitado" | "concluido"
  createdAt: string
  updatedAt: string
  observations?: string
}

export interface StockMovement {
  id: string
  productId: string
  userId: string
  companyId: string
  type: "Entrada" | "Saida"
  quantity: number
  reason?: string
  date: string
  observations?: string
}

export interface Category {
  id: string
  name: string
  description: string
  type: "Patrimonio" | "Estoque" | "Consumo"
  createdAt: string
  companyId: string
  vida_util_meses?: number
  taxa_depreciacao?: number
  status_ativo: boolean
}

export interface SupportMessage {
  id: string
  userId: string
  userName: string
  message: string
  timestamp: string
  isResolved: boolean
}

// Novas interfaces para novas tabelas do banco
export interface Permission {
  id: string
  nome_permissao: string
  descricao: string
  nivel_acesso: number
  pode_gerenciar_usuarios: boolean
  pode_gerenciar_empresas: boolean
  pode_gerenciar_patrimonio: boolean
  pode_gerenciar_estoque: boolean
  pode_gerenciar_fiscal: boolean
  pode_gerar_relatorios: boolean
  data_criacao: string
}

export interface Cargo {
  id: string
  id_empresa: string
  id_departamento: string
  nome_cargo: string
  descricao?: string
  departamento?: string
  nivel_hierarquico?: number
  status_ativo: boolean
  data_criacao: string
}

export interface Departamento {
  id: string
  id_empresa: string
  nome_departamento: string
  descricao?: string
  responsavel?: string
  telefone?: string
  email?: string
  status_ativo: boolean
  data_criacao: string
  data_atualizacao: string
}

export interface BemPatrimonial {
  id: string
  id_empresa: string
  id_departamento?: string
  id_categoria?: string
  descricao: string
  numero_serie?: string
  localizacao_atual?: string
  status?: string
  observacoes?: string
  data_criacao: string
  data_atualizacao?: string
}

export interface NotaFiscal {
  id: string
  id_empresa: string
  numero_nf: string
  serie?: string
  tipo_nf: string
  valor_total?: number
  xml?: string
  observacoes?: string
  fornecedor_cnpj?: string
  fornecedor_nome?: string
  data_criacao: string
  data_atualizacao?: string
}

export interface Ticket {
  id: string
  id_empresa: string
  id_usuario_solicitante: string
  id_setor_solicitante?: string
  tipo_ticket?: string
  titulo: string
  descricao?: string
  prioridade?: string
  status_ticket: string
  data_abertura: string
  data_limite?: string
  data_conclusao?: string
  id_usuario_responsavel?: string
  observacoes_resolucao?: string
}

// Funções de armazenamento
export const storage = {
  // Usuários
  getUsers: (): User[] => {
    if (typeof window === "undefined") return []
    const users = localStorage.getItem("workbox_users")
    return users ? JSON.parse(users) : []
  },

  saveUsers: (users: User[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_users", JSON.stringify(users))
  },

  addUser: (user: Omit<User, "id" | "createdAt">) => {
    const users = storage.getUsers()
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    storage.saveUsers(users)
    return newUser
  },

  updateUser: (id: string, updates: Partial<User>) => {
    const users = storage.getUsers()
    const index = users.findIndex((u) => u.id === id)
    if (index !== -1) {
      users[index] = { ...users[index], ...updates }
      storage.saveUsers(users)
      return users[index]
    }
    return null
  },

  deleteUser: (id: string) => {
    const users = storage.getUsers().filter((u) => u.id !== id)
    storage.saveUsers(users)
  },

  // Produtos
  getProducts: (): Product[] => {
    if (typeof window === "undefined") return []
    const products = localStorage.getItem("workbox_products")
    return products ? JSON.parse(products) : []
  },

  saveProducts: (products: Product[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_products", JSON.stringify(products))
  },

  addProduct: (product: Omit<Product, "id" | "createdAt" | "updatedAt" | "status">) => {
    const products = storage.getProducts()
    const status =
      product.stock <= product.minimum ? (product.stock <= product.minimum * 0.5 ? "critical" : "low") : "normal"

    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      status,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    products.push(newProduct)
    storage.saveProducts(products)

    // Adicionar atividade
    storage.addActivity({
      action: "Produto adicionado",
      description: product.name,
      icon: "Plus",
      color: "text-green-600",
      userId: "current-user",
    })

    return newProduct
  },

  updateProduct: (id: string, updates: Partial<Product>) => {
    const products = storage.getProducts()
    const index = products.findIndex((p) => p.id === id)
    if (index !== -1) {
      const updatedProduct = {
        ...products[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      }

      // Recalcular status
      updatedProduct.status =
        updatedProduct.stock <= updatedProduct.minimum
          ? updatedProduct.stock <= updatedProduct.minimum * 0.5
            ? "critical"
            : "low"
          : "normal"

      products[index] = updatedProduct
      storage.saveProducts(products)

      storage.addActivity({
        action: "Produto atualizado",
        description: updatedProduct.name,
        icon: "Package",
        color: "text-blue-600",
        userId: "current-user",
      })

      return updatedProduct
    }
    return null
  },

  deleteProduct: (id: string) => {
    const products = storage.getProducts()
    const product = products.find((p) => p.id === id)
    const filteredProducts = products.filter((p) => p.id !== id)
    storage.saveProducts(filteredProducts)

    if (product) {
      storage.addActivity({
        action: "Produto removido",
        description: product.name,
        icon: "Trash2",
        color: "text-red-600",
        userId: "current-user",
      })
    }
  },

  // Notas Fiscais
  getInvoices: (): Invoice[] => {
    if (typeof window === "undefined") return []
    const invoices = localStorage.getItem("workbox_invoices")
    return invoices ? JSON.parse(invoices) : []
  },

  saveInvoices: (invoices: Invoice[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_invoices", JSON.stringify(invoices))
  },

  addInvoice: (invoice: Omit<Invoice, "id" | "createdAt">) => {
    const invoices = storage.getInvoices()
    const newInvoice: Invoice = {
      ...invoice,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    invoices.push(newInvoice)
    storage.saveInvoices(invoices)

    storage.addActivity({
      action: "Nota fiscal processada",
      description: `${invoice.type} ${invoice.number}`,
      icon: "FileText",
      color: "text-blue-600",
      userId: "current-user",
    })

    return newInvoice
  },

  parseAndSaveXML: async (file: File): Promise<Invoice | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const xmlContent = e.target?.result as string

        // Basic XML parsing (in production, use a proper XML parser)
        const parser = new DOMParser()
        const xmlDoc = parser.parseFromString(xmlContent, "text/xml")

        try {
          // Extract basic information from XML (adjust selectors based on actual XML structure)
          const nfeNode = xmlDoc.querySelector("NFe, nfeProc")
          const infNFeNode = xmlDoc.querySelector("infNFe")
          const ideNode = xmlDoc.querySelector("ide")
          const emitNode = xmlDoc.querySelector("emit")
          const totalNode = xmlDoc.querySelector("total ICMSTot")

          const number = ideNode?.querySelector("nNF")?.textContent || ""
          const serie = ideNode?.querySelector("serie")?.textContent || ""
          const date = ideNode?.querySelector("dhEmi")?.textContent || new Date().toISOString()
          const supplierName = emitNode?.querySelector("xNome")?.textContent || "Fornecedor Desconhecido"
          const supplierCnpj = emitNode?.querySelector("CNPJ")?.textContent || ""
          const value = totalNode?.querySelector("vNF")?.textContent || "0.00"

          const invoice = storage.addInvoice({
            number,
            serie,
            type: "NF-e",
            date,
            supplierName,
            supplierCnpj,
            value: `R$ ${Number.parseFloat(value).toFixed(2)}`,
            xml: xmlContent,
          })

          resolve(invoice)
        } catch (error) {
          console.error("[v0] Error parsing XML:", error)
          resolve(null)
        }
      }
      reader.readAsText(file)
    })
  },

  // Notificações
  getNotifications: (): Notification[] => {
    if (typeof window === "undefined") return []
    const notifications = localStorage.getItem("workbox_notifications")
    return notifications ? JSON.parse(notifications) : []
  },

  saveNotifications: (notifications: Notification[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_notifications", JSON.stringify(notifications))
  },

  addNotification: (notification: Omit<Notification, "id" | "createdAt">) => {
    const notifications = storage.getNotifications()
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    notifications.unshift(newNotification) // Adicionar no início
    storage.saveNotifications(notifications.slice(0, 50)) // Manter apenas 50
    return newNotification
  },

  markNotificationAsRead: (id: string) => {
    const notifications = storage.getNotifications()
    const index = notifications.findIndex((n) => n.id === id)
    if (index !== -1) {
      notifications[index].read = true
      storage.saveNotifications(notifications)
    }
  },

  markAllNotificationsAsRead: () => {
    const notifications = storage.getNotifications().map((n) => ({ ...n, read: true }))
    storage.saveNotifications(notifications)
  },

  // Atividades
  getActivities: (): Activity[] => {
    if (typeof window === "undefined") return []
    const activities = localStorage.getItem("workbox_activities")
    return activities ? JSON.parse(activities) : []
  },

  saveActivities: (activities: Activity[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_activities", JSON.stringify(activities))
  },

  addActivity: (activity: Omit<Activity, "id" | "time">) => {
    const activities = storage.getActivities()
    const newActivity: Activity = {
      ...activity,
      id: Date.now().toString(),
      time: new Date().toISOString(),
    }
    activities.unshift(newActivity) // Adicionar no início
    storage.saveActivities(activities.slice(0, 100)) // Manter apenas 100
    return newActivity
  },

  // Empresas
  getCompanies: (): Company[] => {
    if (typeof window === "undefined") return []
    const companies = localStorage.getItem("workbox_companies")
    return companies ? JSON.parse(companies) : []
  },

  saveCompanies: (companies: Company[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_companies", JSON.stringify(companies))
  },

  addCompany: (company: Omit<Company, "id" | "createdAt">) => {
    const companies = storage.getCompanies()
    const newCompany: Company = {
      ...company,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    companies.push(newCompany)
    storage.saveCompanies(companies)
    return newCompany
  },

  getCurrentCompany: (): Company | null => {
    if (typeof window === "undefined") return null
    const company = localStorage.getItem("workbox_current_company")
    return company ? JSON.parse(company) : null
  },

  setCurrentCompany: (company: Company) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_current_company", JSON.stringify(company))
  },

  getUserCompanies: (userId: string): Company[] => {
    const users = storage.getUsers()
    const user = users.find((u) => u.id === userId)
    if (!user) return []
    const companies = storage.getCompanies()
    return companies.filter((c) => c.id === user.companyId)
  },

  loginUser: (identifier: string, password: string): User | null => {
    const users = storage.getUsers()
    const user = users.find(
      (u) => (u.id === identifier || u.email === identifier) && u.password === password && u.status === "active",
    )
    if (user) {
      storage.setCurrentUser(user)
      const company = storage.getCompanies().find((c) => c.id === user.companyId)
      if (company) {
        storage.setCurrentCompany(company)
      }
      return user
    }
    return null
  },

  // Perfil do usuário atual
  getCurrentUser: (): User | null => {
    if (typeof window === "undefined") return null
    const user = localStorage.getItem("workbox_current_user")
    return user ? JSON.parse(user) : null
  },

  setCurrentUser: (user: User) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_current_user", JSON.stringify(user))
  },

  // Upload de avatar
  saveAvatar: (userId: string, file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const base64 = e.target?.result as string
        const user = storage.getCurrentUser()
        if (user && user.id === userId) {
          const updatedUser = { ...user, avatar: base64 }
          storage.setCurrentUser(updatedUser)
          storage.updateUser(userId, { avatar: base64 })
        }
        resolve(base64)
      }
      reader.readAsDataURL(file)
    })
  },

  // Requisições de Patrimônio
  getPatrimonyRequests: (): PatrimonyRequest[] => {
    if (typeof window === "undefined") return []
    const requests = localStorage.getItem("workbox_patrimony_requests")
    return requests ? JSON.parse(requests) : []
  },

  savePatrimonyRequests: (requests: PatrimonyRequest[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_patrimony_requests", JSON.stringify(requests))
  },

  addPatrimonyRequest: (request: Omit<PatrimonyRequest, "id" | "createdAt" | "updatedAt">) => {
    const requests = storage.getPatrimonyRequests()
    const newRequest: PatrimonyRequest = {
      ...request,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    requests.push(newRequest)
    storage.savePatrimonyRequests(requests)

    storage.addNotification({
      title: "Requisição Criada",
      message: `Novo pedido de ${request.type}: ${request.title}`,
      type: "info",
      read: false,
    })

    return newRequest
  },

  updatePatrimonyRequest: (id: string, updates: Partial<PatrimonyRequest>) => {
    const requests = storage.getPatrimonyRequests()
    const index = requests.findIndex((r) => r.id === id)
    if (index !== -1) {
      requests[index] = { ...requests[index], ...updates, updatedAt: new Date().toISOString() }
      storage.savePatrimonyRequests(requests)
      return requests[index]
    }
    return null
  },

  deletePatrimonyRequest: (id: string) => {
    const requests = storage.getPatrimonyRequests().filter((r) => r.id !== id)
    storage.savePatrimonyRequests(requests)
  },

  // Movimentos de estoque
  getStockMovements: (): StockMovement[] => {
    if (typeof window === "undefined") return []
    const movements = localStorage.getItem("workbox_stock_movements")
    return movements ? JSON.parse(movements) : []
  },

  saveStockMovements: (movements: StockMovement[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_stock_movements", JSON.stringify(movements))
  },

  addStockMovement: (movement: Omit<StockMovement, "id" | "date">) => {
    const movements = storage.getStockMovements()
    const newMovement: StockMovement = {
      ...movement,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    }
    movements.push(newMovement)
    storage.saveStockMovements(movements)

    // Atualizar estoque do produto
    const product = storage.getProducts().find((p) => p.id === newMovement.productId)
    if (product) {
      const updatedStock =
        product.stock + (newMovement.type === "Entrada" ? newMovement.quantity : -newMovement.quantity)
      storage.updateProduct(product.id, { stock: updatedStock })
    }

    // Adicionar atividade
    storage.addActivity({
      action: newMovement.type === "Entrada" ? "Entrada de estoque" : "Saída de estoque",
      description: `Produto: ${movement.productId}, Quantidade: ${movement.quantity}`,
      icon: newMovement.type === "Entrada" ? "ArrowUp" : "ArrowDown",
      color: newMovement.type === "Entrada" ? "text-green-600" : "text-red-600",
      userId: "current-user",
    })

    return newMovement
  },

  getCategories: (): Category[] => {
    if (typeof window === "undefined") return []
    const categories = localStorage.getItem("workbox_categories")
    return categories ? JSON.parse(categories) : []
  },

  saveCategories: (categories: Category[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_categories", JSON.stringify(categories))
  },

  addCategory: (category: Omit<Category, "id" | "createdAt">) => {
    const categories = storage.getCategories()
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    categories.push(newCategory)
    storage.saveCategories(categories)
    return newCategory
  },

  // Funções para Permissions
  getPermissions: (): Permission[] => {
    if (typeof window === "undefined") return []
    const permissions = localStorage.getItem("workbox_permissions")
    return permissions ? JSON.parse(permissions) : []
  },

  savePermissions: (permissions: Permission[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_permissions", JSON.stringify(permissions))
  },

  addPermission: (permission: Omit<Permission, "id" | "data_criacao">) => {
    const permissions = storage.getPermissions()
    const newPermission: Permission = {
      ...permission,
      id: Date.now().toString(),
      data_criacao: new Date().toISOString(),
    }
    permissions.push(newPermission)
    storage.savePermissions(permissions)
    return newPermission
  },

  updatePermission: (id: string, updates: Partial<Permission>) => {
    const permissions = storage.getPermissions()
    const index = permissions.findIndex((p) => p.id === id)
    if (index !== -1) {
      permissions[index] = { ...permissions[index], ...updates }
      storage.savePermissions(permissions)
      return permissions[index]
    }
    return null
  },

  deletePermission: (id: string) => {
    const permissions = storage.getPermissions().filter((p) => p.id !== id)
    storage.savePermissions(permissions)
  },

  // Funções para Cargos
  getCargos: (): Cargo[] => {
    if (typeof window === "undefined") return []
    const cargos = localStorage.getItem("workbox_cargos")
    return cargos ? JSON.parse(cargos) : []
  },

  saveCargos: (cargos: Cargo[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_cargos", JSON.stringify(cargos))
  },

  addCargo: (cargo: Omit<Cargo, "id" | "data_criacao">) => {
    const cargos = storage.getCargos()
    const newCargo: Cargo = {
      ...cargo,
      id: Date.now().toString(),
      data_criacao: new Date().toISOString(),
    }
    cargos.push(newCargo)
    storage.saveCargos(cargos)
    return newCargo
  },

  // Funções para Departamentos
  getDepartamentos: (): Departamento[] => {
    if (typeof window === "undefined") return []
    const departamentos = localStorage.getItem("workbox_departamentos")
    return departamentos ? JSON.parse(departamentos) : []
  },

  saveDepartamentos: (departamentos: Departamento[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_departamentos", JSON.stringify(departamentos))
  },

  addDepartamento: (departamento: Omit<Departamento, "id" | "data_criacao" | "data_atualizacao">) => {
    const departamentos = storage.getDepartamentos()
    const newDepartamento: Departamento = {
      ...departamento,
      id: Date.now().toString(),
      data_criacao: new Date().toISOString(),
      data_atualizacao: new Date().toISOString(),
    }
    departamentos.push(newDepartamento)
    storage.saveDepartamentos(departamentos)
    return newDepartamento
  },

  // Funções para Tickets (integração com suporte)
  getTickets: (): Ticket[] => {
    if (typeof window === "undefined") return []
    const tickets = localStorage.getItem("workbox_tickets")
    return tickets ? JSON.parse(tickets) : []
  },

  saveTickets: (tickets: Ticket[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem("workbox_tickets", JSON.stringify(tickets))
  },

  addTicket: (ticket: Omit<Ticket, "id" | "data_abertura">) => {
    const tickets = storage.getTickets()
    const newTicket: Ticket = {
      ...ticket,
      id: Date.now().toString(),
      data_abertura: new Date().toISOString(),
      status_ticket: "aberto",
    }
    tickets.push(newTicket)
    storage.saveTickets(tickets)
    return newTicket
  },

  updateTicket: (id: string, updates: Partial<Ticket>) => {
    const tickets = storage.getTickets()
    const index = tickets.findIndex((t) => t.id === id)
    if (index !== -1) {
      tickets[index] = { ...tickets[index], ...updates }
      storage.saveTickets(tickets)
      return tickets[index]
    }
    return null
  },

  generateReport: (reportType: string, period: string): string => {
    let data: any = {}

    switch (reportType) {
      case "inventory":
        const products = storage.getProducts()
        data = {
          reportType: "Relatório de Estoque",
          period,
          generatedAt: new Date().toISOString(),
          summary: {
            totalProducts: products.length,
            totalStock: products.reduce((sum, p) => sum + p.stock, 0),
            lowStock: products.filter((p) => p.status === "low").length,
            criticalStock: products.filter((p) => p.status === "critical").length,
          },
          products: products.map((p) => ({
            id: p.id,
            name: p.name,
            sku: p.sku,
            category: p.category,
            stock: p.stock,
            minimum: p.minimum,
            status: p.status,
            price: p.price,
          })),
        }
        break

      case "fiscal":
        const invoices = storage.getInvoices()
        data = {
          reportType: "Relatório Fiscal",
          period,
          generatedAt: new Date().toISOString(),
          summary: {
            totalInvoices: invoices.length,
            totalValue: invoices.reduce((sum, inv) => {
              const value = Number.parseFloat(inv.value.replace(/[^\d,]/g, "").replace(",", "."))
              return sum + (isNaN(value) ? 0 : value)
            }, 0),
          },
          invoices: invoices.map((inv) => ({
            id: inv.id,
            number: inv.number,
            type: inv.type,
            date: inv.date,
            supplier: inv.supplierName,
            cnpj: inv.supplierCnpj,
            value: inv.value,
          })),
        }
        break

      case "users":
        const users = storage.getUsers()
        data = {
          reportType: "Relatório de Usuários",
          period,
          generatedAt: new Date().toISOString(),
          summary: {
            totalUsers: users.length,
            activeUsers: users.filter((u) => u.status === "active").length,
            admins: users.filter((u) => u.role === "admin").length,
            managers: users.filter((u) => u.role === "manager").length,
            regularUsers: users.filter((u) => u.role === "user").length,
          },
          users: users.map((u) => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role,
            department: u.department,
            status: u.status,
            lastAccess: u.lastAccess,
          })),
        }
        break

      default:
        data = { error: "Report type not found" }
    }

    return JSON.stringify(data, null, 2)
  },

  downloadReport: (reportData: string, filename: string) => {
    const blob = new Blob([reportData], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  },

  downloadXML: (invoice: Invoice) => {
    if (!invoice.xml) return

    const blob = new Blob([invoice.xml], { type: "text/xml" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `NF-${invoice.number}.xml`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  },

  canModifyUser: (currentUserId: string, targetUserId: string, currentUserRole: string): boolean => {
    // Users cannot modify their own role unless they are admin
    if (currentUserId === targetUserId && currentUserRole !== "admin") {
      return false
    }
    return true
  },

  hasPermission: (userRole: string, requiredPermission: string): boolean => {
    const rolePermissions = {
      admin: [
        "gerenciar_usuarios",
        "gerenciar_empresas",
        "gerenciar_patrimonio",
        "gerenciar_estoque",
        "gerenciar_fiscal",
        "gerar_relatorios",
        "aprovar_solicitacoes",
      ],
      manager: ["gerenciar_patrimonio", "gerenciar_estoque", "gerar_relatorios", "aprovar_solicitacoes"],
      user: ["visualizar_relatorios", "criar_solicitacoes"],
    }

    return rolePermissions[userRole as keyof typeof rolePermissions]?.includes(requiredPermission) || false
  },
}

// Inicializar dados de exemplo
export const initializeData = () => {
  if (typeof window === "undefined") return

  // Usuários de exemplo
  if (storage.getUsers().length === 0) {
    const sampleUsers: User[] = [
      {
        id: "1",
        name: "João Silva",
        email: "joao.silva@empresa.com",
        password: "password123",
        role: "admin",
        status: "active",
        department: "TI",
        lastAccess: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        companyId: "1",
      },
      {
        id: "2",
        name: "Maria Santos",
        email: "maria.santos@empresa.com",
        password: "password123",
        role: "manager",
        status: "active",
        department: "Vendas",
        lastAccess: new Date(Date.now() - 3600000).toISOString(),
        createdAt: new Date().toISOString(),
        companyId: "1",
      },
    ]
    storage.saveUsers(sampleUsers)
    storage.setCurrentUser(sampleUsers[0])
  }

  // Empresas de exemplo
  if (storage.getCompanies().length === 0) {
    const sampleCompanies: Company[] = [
      {
        id: "1",
        name: "Empresa XYZ",
        cnpj: "12345678901234",
        email: "contato@empresa.com",
        phone: "(11) 1234-5678",
        estado: "SP",
        cidade: "São Paulo",
        cep: "01234-567",
        bairro: "Bairro das Flores",
        endereco: "Rua das Flores",
        numero: "123",
        referencia: "Próximo ao parque",
        complemento: "Apartamento 4B",
        createdAt: new Date().toISOString(),
        statusAtivo: true,
      },
    ]
    storage.saveCompanies(sampleCompanies)
  }

  // Produtos de exemplo
  if (storage.getProducts().length === 0) {
    const sampleProducts: Product[] = [
      {
        id: "1",
        name: "Notebook Dell Inspiron 15",
        category: "Eletrônicos",
        sku: "SKU001",
        stock: 15,
        minimum: 10,
        price: "R$ 2.499,00",
        status: "normal",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        companyId: "1",
      },
      {
        id: "2",
        name: "Mouse Logitech MX Master",
        category: "Periféricos",
        sku: "SKU002",
        stock: 5,
        minimum: 15,
        price: "R$ 299,00",
        status: "low",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        companyId: "1",
      },
    ]
    storage.saveProducts(sampleProducts)
  }

  // Notificações de exemplo
  if (storage.getNotifications().length === 0) {
    storage.addNotification({
      title: "Estoque Baixo",
      message: "Mouse Logitech MX Master está com estoque baixo (5 unidades)",
      type: "warning",
      read: false,
    })

    storage.addNotification({
      title: "Bem-vindo ao WorkBox!",
      message: "Sistema inicializado com sucesso",
      type: "success",
      read: false,
    })
  }

  // Permissões padrão
  if (storage.getPermissions().length === 0) {
    const defaultPermissions: Permission[] = [
      {
        id: "1",
        nome_permissao: "Administrador",
        descricao: "Acesso total ao sistema",
        nivel_acesso: 1,
        pode_gerenciar_usuarios: true,
        pode_gerenciar_empresas: true,
        pode_gerenciar_patrimonio: true,
        pode_gerenciar_estoque: true,
        pode_gerenciar_fiscal: true,
        pode_gerar_relatorios: true,
        data_criacao: new Date().toISOString(),
      },
      {
        id: "2",
        nome_permissao: "Gerente",
        descricao: "Acesso gerencial",
        nivel_acesso: 2,
        pode_gerenciar_usuarios: false,
        pode_gerenciar_empresas: false,
        pode_gerenciar_patrimonio: true,
        pode_gerenciar_estoque: true,
        pode_gerenciar_fiscal: false,
        pode_gerar_relatorios: true,
        data_criacao: new Date().toISOString(),
      },
      {
        id: "3",
        nome_permissao: "Usuário",
        descricao: "Acesso básico",
        nivel_acesso: 3,
        pode_gerenciar_usuarios: false,
        pode_gerenciar_empresas: false,
        pode_gerenciar_patrimonio: false,
        pode_gerenciar_estoque: false,
        pode_gerenciar_fiscal: false,
        pode_gerar_relatorios: false,
        data_criacao: new Date().toISOString(),
      },
    ]
    storage.savePermissions(defaultPermissions)
  }
}
