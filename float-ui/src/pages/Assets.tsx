import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { assetsApi, loansApi } from '../services/api'
import type { CreateAssetDto, Asset, Loan } from '../services/api'
import type { CreateLoanDto } from '../components/LoanForm'
import AssetCard from '../components/AssetCard'
import AssetForm from '../components/AssetForm'
import LoanForm from '../components/LoanForm'

export default function Assets() {
    const [showAssetForm, setShowAssetForm] = useState(false)
    const [editingAsset, setEditingAsset] = useState<Asset | null>(null)
    const [selectedAssetForLoan, setSelectedAssetForLoan] = useState<
        number | null
    >(null)
    const [editingLoan, setEditingLoan] = useState<{
        assetId: number
        loan: Loan
    } | null>(null)
    const queryClient = useQueryClient()

    const { data: assets, isLoading } = useQuery({
        queryKey: ['assets'],
        queryFn: assetsApi.getAll,
    })

    const createAssetMutation = useMutation({
        mutationFn: assetsApi.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] })
            setShowAssetForm(false)
        },
    })

    const updateAssetMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: CreateAssetDto }) =>
            assetsApi.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] })
            setEditingAsset(null)
        },
    })

    const deleteAssetMutation = useMutation({
        mutationFn: assetsApi.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] })
        },
    })

    const createLoanMutation = useMutation({
        mutationFn: loansApi.create,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] })
            setSelectedAssetForLoan(null)
        },
    })

    const updateLoanMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: CreateLoanDto }) =>
            loansApi.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['assets'] })
            setEditingLoan(null)
        },
    })

    const handleAssetSubmit = (asset: CreateAssetDto) => {
        if (editingAsset) {
            updateAssetMutation.mutate({ id: editingAsset.id, data: asset })
        } else {
            createAssetMutation.mutate(asset)
        }
    }

    const handleLoanSubmit = (loan: CreateLoanDto) => {
        if (editingLoan) {
            updateLoanMutation.mutate({ id: editingLoan.loan.id, data: loan })
        } else {
            createLoanMutation.mutate(loan)
        }
    }

    const handleEdit = (asset: Asset) => {
        setEditingAsset(asset)
        setShowAssetForm(false)
    }

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this asset?')) {
            deleteAssetMutation.mutate(id)
        }
    }

    const handleEditLoan = (asset: Asset) => {
        if (asset.loan) {
            setEditingLoan({ assetId: asset.id, loan: asset.loan })
            setSelectedAssetForLoan(null)
        }
    }

    const handleCancelForm = () => {
        setShowAssetForm(false)
        setEditingAsset(null)
    }

    if (isLoading) {
        return <div className='p-8'>Loading...</div>
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-7xl mx-auto p-8'>
                <div className='flex justify-between items-center mb-8'>
                    <h1 className='text-4xl font-bold'>Assets</h1>
                    <button
                        onClick={() => {
                            setShowAssetForm(!showAssetForm)
                            setEditingAsset(null)
                        }}
                        className='bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition'
                    >
                        {showAssetForm ? 'Cancel' : '+ Add Asset'}
                    </button>
                </div>

                {(showAssetForm || editingAsset) && (
                    <div className='mb-8'>
                        <AssetForm
                            asset={editingAsset || undefined}
                            onSubmit={handleAssetSubmit}
                            onCancel={handleCancelForm}
                        />
                    </div>
                )}

                {(selectedAssetForLoan || editingLoan) && (
                    <div className='mb-8'>
                        <LoanForm
                            assetId={
                                editingLoan?.assetId || selectedAssetForLoan!
                            }
                            loan={editingLoan?.loan}
                            onSubmit={handleLoanSubmit}
                            onCancel={() => {
                                setSelectedAssetForLoan(null)
                                setEditingLoan(null)
                            }}
                        />
                    </div>
                )}

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                    {assets?.map((asset) => (
                        <AssetCard
                            key={asset.id}
                            asset={asset}
                            onAddLoan={setSelectedAssetForLoan}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onEditLoan={handleEditLoan} // ADD THIS LINE
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
