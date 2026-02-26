// base url for all api calls to backend
const API_BASE_URL = 'http://localhost:5269/api'

// ts interface matching the asset dto returned from backend
export interface Asset {
    id: number
    name: string
    type: string
    purchasePrice: number
    currentValue: number
    purchaseDate: string
    annualDepreciationRate: number
    lastUpdated: string
    currentEquity: number
    loan: Loan | null
}

// loan dto interface
export interface Loan {
    id: number
    originalAmount: number
    currentBalance: number
    interestRate: number
    monthlyPayment: number
    startDate: string
    termMonths: number
    payoffDate: string
    totalInterestPaid: number
}

// interface for creating new asset (no id, calculated fields)
export interface CreateAssetDto {
    name: string
    type: string
    purchasePrice: number
    currentValue: number
    purchaseDate: string
    annualDepreciationRate: number
}

// object containing all asset-related api functions
export const assetsApi = {
    // fetch all assets from db
    getAll: async (): Promise<Asset[]> => {
        const response = await fetch(`${API_BASE_URL}/assets`)
        if (!response.ok) throw new Error('Failed to fetch assets')
        return response.json()
    },

    // fetch single asset by id
    getById: async (id: number): Promise<Asset> => {
        const response = await fetch(`${API_BASE_URL}/assets/${id}`)
        if (!response.ok) throw new Error('Failed to fetch asset')
        return response.json()
    },

    // create new asset in db
    create: async (asset: CreateAssetDto): Promise<Asset> => {
        const response = await fetch(`${API_BASE_URL}/assets`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(asset),
        })
        if (!response.ok) throw new Error('Failed to create asset')
        return response.json()
    },

    update: async (id: number, asset: CreateAssetDto): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(asset),
        })
        if (!response.ok) throw new Error('Failed to update asset')
        // don't parse json - backend returns 204 no content
    },

    // delete asset from db
    delete: async (id: number): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
            method: 'DELETE',
        })
        if (!response.ok) throw new Error('Failed to delete asset')
    },
}

export interface CreateLoanDto {
    assetId: number
    originalAmount: number
    currentBalance: number
    interestRate: number
    monthlyPayment: number
    startDate: string
    termMonths: number
}

export const loansApi = {
    create: async (loan: CreateLoanDto): Promise<Loan> => {
        const response = await fetch(`${API_BASE_URL}/loans`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(loan),
        })
        if (!response.ok) throw new Error('Failed to create loan')
        return response.json()
    },

    update: async (id: number, loan: CreateLoanDto): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/loans/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(loan),
        })
        if (!response.ok) throw new Error('Failed to update loan')
    },

    delete: async (id: number): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/loans/${id}`, {
            method: 'DELETE',
        })
        if (!response.ok) throw new Error('Failed to delete loan')
    },
}
