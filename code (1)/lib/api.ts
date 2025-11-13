// Configuração centralized da API para integração com backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

export interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  body?: any
  headers?: Record<string, string>
  token?: string
}

// Função genérica para fazer requisições à API
export async function apiCall<T>(endpoint: string, options: ApiOptions = {}): Promise<ApiResponse<T>> {
  const { method = "GET", body, headers = {}, token } = options

  try {
    const url = `${API_BASE_URL}${endpoint}`
    const defaultHeaders: Record<string, string> = {
      "Content-Type": "application/json",
      ...headers,
    }

    // Adicionar token se fornecido ou existir no localStorage
    const authToken = token || (typeof window !== "undefined" ? localStorage.getItem("auth_token") : null)
    if (authToken) {
      defaultHeaders["Authorization"] = `Bearer ${authToken}`
    }

    const response = await fetch(url, {
      method,
      headers: defaultHeaders,
      body: body ? JSON.stringify(body) : undefined,
    })

    const data = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: data.error || "Erro na requisição",
      }
    }

    return {
      success: true,
      data: data.data || data,
    }
  } catch (error) {
    console.error(`[API] Erro na chamada ${endpoint}:`, error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
    }
  }
}

// API de Autenticação
export const authApi = {
  login: (identifier: string, senha: string) =>
    apiCall<{ user: any; accessToken: string; refreshToken: string }>("/api/auth/login", {
      method: "POST",
      body: { identifier, senha },
    }),

  logout: () =>
    apiCall("/api/auth/logout", {
      method: "POST",
    }),
}

// API de Usuários
export const usersApi = {
  getUsers: () => apiCall<any[]>("/api/usuarios", { method: "GET" }),

  getUser: (id: string) => apiCall<any>(`/api/usuarios/${id}`, { method: "GET" }),

  createUser: (data: any) =>
    apiCall<any>("/api/usuarios", {
      method: "POST",
      body: data,
    }),

  updateUser: (id: string, data: any) =>
    apiCall<any>(`/api/usuarios/${id}`, {
      method: "PUT",
      body: data,
    }),

  deleteUser: (id: string) =>
    apiCall(`/api/usuarios/${id}`, {
      method: "DELETE",
    }),

  getUserCompanies: (userId: string) => apiCall<any[]>(`/api/usuarios/${userId}/companies`, { method: "GET" }),
}

// API de Empresas
export const companiesApi = {
  getCompanies: () => apiCall<any[]>("/api/empresas", { method: "GET" }),

  getCompany: (id: string) => apiCall<any>(`/api/empresas/${id}`, { method: "GET" }),

  createCompany: (data: any) =>
    apiCall<any>("/api/empresas", {
      method: "POST",
      body: data,
    }),

  updateCompany: (id: string, data: any) =>
    apiCall<any>(`/api/empresas/${id}`, {
      method: "PUT",
      body: data,
    }),
}

// API de Produtos
export const productsApi = {
  getProducts: () =>
    apiCall<any[]>("/api/produtos", {
      method: "GET",
    }),

  getProduct: (id: string) => apiCall<any>(`/api/produtos/${id}`, { method: "GET" }),

  createProduct: (data: any) =>
    apiCall<any>("/api/produtos", {
      method: "POST",
      body: data,
    }),

  updateProduct: (id: string, data: any) =>
    apiCall<any>(`/api/produtos/${id}`, {
      method: "PUT",
      body: data,
    }),

  deleteProduct: (id: string) =>
    apiCall(`/api/produtos/${id}`, {
      method: "DELETE",
    }),

  getStats: () => apiCall<any>("/api/produtos/stats/summary", { method: "GET" }),
}

// API de Categorias
export const categoriesApi = {
  getCategories: () => apiCall<any[]>("/api/categorias", { method: "GET" }),

  getCategory: (id: string) => apiCall<any>(`/api/categorias/${id}`, { method: "GET" }),

  createCategory: (data: any) =>
    apiCall<any>("/api/categorias", {
      method: "POST",
      body: data,
    }),

  updateCategory: (id: string, data: any) =>
    apiCall<any>(`/api/categorias/${id}`, {
      method: "PUT",
      body: data,
    }),

  deleteCategory: (id: string) =>
    apiCall(`/api/categorias/${id}`, {
      method: "DELETE",
    }),
}

// API de Movimentações
export const movementsApi = {
  getMovements: () => apiCall<any[]>("/api/movimentacoes", { method: "GET" }),

  getMovement: (id: string) => apiCall<any>(`/api/movimentacoes/${id}`, { method: "GET" }),

  createMovement: (data: any) =>
    apiCall<any>("/api/movimentacoes", {
      method: "POST",
      body: data,
    }),

  updateMovement: (id: string, data: any) =>
    apiCall<any>(`/api/movimentacoes/${id}`, {
      method: "PUT",
      body: data,
    }),

  deleteMovement: (id: string) =>
    apiCall(`/api/movimentacoes/${id}`, {
      method: "DELETE",
    }),
}

// API de Permissões
export const permissionsApi = {
  getPermissions: () => apiCall<any[]>("/api/permissoes", { method: "GET" }),

  getPermission: (id: string) => apiCall<any>(`/api/permissoes/${id}`, { method: "GET" }),

  createPermission: (data: any) =>
    apiCall<any>("/api/permissoes", {
      method: "POST",
      body: data,
    }),

  updatePermission: (id: string, data: any) =>
    apiCall<any>(`/api/permissoes/${id}`, {
      method: "PUT",
      body: data,
    }),

  deletePermission: (id: string) =>
    apiCall(`/api/permissoes/${id}`, {
      method: "DELETE",
    }),
}

// API de Cargos
export const rolesApi = {
  getRoles: () => apiCall<any[]>("/api/cargos", { method: "GET" }),

  getRole: (id: string) => apiCall<any>(`/api/cargos/${id}`, { method: "GET" }),

  createRole: (data: any) =>
    apiCall<any>("/api/cargos", {
      method: "POST",
      body: data,
    }),

  updateRole: (id: string, data: any) =>
    apiCall<any>(`/api/cargos/${id}`, {
      method: "PUT",
      body: data,
    }),

  deleteRole: (id: string) =>
    apiCall(`/api/cargos/${id}`, {
      method: "DELETE",
    }),
}

// API de Departamentos
export const departmentsApi = {
  getDepartments: () => apiCall<any[]>("/api/departamentos", { method: "GET" }),

  getDepartment: (id: string) => apiCall<any>(`/api/departamentos/${id}`, { method: "GET" }),

  createDepartment: (data: any) =>
    apiCall<any>("/api/departamentos", {
      method: "POST",
      body: data,
    }),

  updateDepartment: (id: string, data: any) =>
    apiCall<any>(`/api/departamentos/${id}`, {
      method: "PUT",
      body: data,
    }),

  deleteDepartment: (id: string) =>
    apiCall(`/api/departamentos/${id}`, {
      method: "DELETE",
    }),
}

// API de Notas Fiscais
export const invoicesApi = {
  getInvoices: (filters?: any) => apiCall<any[]>("/api/notas", { method: "GET" }),

  getInvoice: (id: string) => apiCall<any>(`/api/notas/${id}`, { method: "GET" }),

  uploadInvoice: (file: File, type: "NF-e" | "NFC-e") => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("type", type)

    return fetch(`${API_BASE_URL}/api/notas`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
      },
      body: formData,
    }).then((res) => res.json())
  },

  updateInvoice: (id: string, data: any) =>
    apiCall<any>(`/api/notas/${id}`, {
      method: "PUT",
      body: data,
    }),

  deleteInvoice: (id: string) =>
    apiCall(`/api/notas/${id}`, {
      method: "DELETE",
    }),
}

// API de Notificações
export const notificationsApi = {
  getNotifications: () => apiCall<any[]>("/api/notifications", { method: "GET" }),

  markAsRead: (id: string) =>
    apiCall(`/api/notifications/${id}/read`, {
      method: "POST",
    }),

  markAllAsRead: () =>
    apiCall("/api/notifications/read-all", {
      method: "POST",
    }),
}

// API de Atividades
export const activitiesApi = {
  getActivities: (limit = 50, offset = 0) =>
    apiCall<any[]>(`/api/activities?limit=${limit}&offset=${offset}`, { method: "GET" }),
}

// API de Dashboard
export const dashboardApi = {
  getStats: () => apiCall<any>("/api/dashboard/stats", { method: "GET" }),

  getRecentActivities: () => apiCall<any[]>("/api/dashboard/recent-activities", { method: "GET" }),

  getTopProducts: () => apiCall<any[]>("/api/dashboard/top-products", { method: "GET" }),

  getStockAlerts: () => apiCall<any[]>("/api/dashboard/stock-alert", { method: "GET" }),
}
