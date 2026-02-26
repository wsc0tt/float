import type { Asset } from '../services/api'

interface AssetCardProps {
    asset: Asset
    onAddLoan?: (assetId: number) => void
    onEdit?: (asset: Asset) => void
    onDelete?: (assetId: number) => void
    onEditLoan?: (asset: Asset) => void
}

export default function AssetCard({
    asset,
    onAddLoan,
    onEdit,
    onDelete,
    onEditLoan,
}: AssetCardProps) {
    const isUnderwater = asset.currentEquity < 0

    return (
        <div className='bg-white rounded-lg shadow p-6'>
            <div className='flex justify-between items-start'>
                <div>
                    <h3 className='text-lg font-semibold'>{asset.name}</h3>
                    <p className='text-sm text-gray-500'>{asset.type}</p>
                </div>
                <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                        isUnderwater
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-700'
                    }`}
                >
                    {isUnderwater ? 'Underwater' : 'Positive Equity'}
                </span>
            </div>

            <div className='mt-4 grid grid-cols-2 gap-4'>
                <div>
                    <p className='text-sm text-gray-500'>Current Value</p>
                    <p className='text-xl font-bold'>
                        ${asset.currentValue.toLocaleString()}
                    </p>
                </div>
                {asset.loan ? (
                    <div>
                        <p className='text-sm text-gray-500'>Loan Balance</p>
                        <p className='text-xl font-bold'>
                            ${asset.loan.currentBalance.toLocaleString()}
                        </p>
                        {onEditLoan && (
                            <button
                                onClick={() => onEditLoan(asset)}
                                className='mt-1 text-sm text-blue-600 hover:text-blue-700'
                            >
                                Edit Loan
                            </button>
                        )}
                    </div>
                ) : (
                    <div>
                        <p className='text-sm text-gray-500'>No Loan</p>
                        {onAddLoan && (
                            <button
                                onClick={() => onAddLoan(asset.id)}
                                className='mt-1 text-sm text-blue-600 hover:text-blue-700'
                            >
                                + Add Loan
                            </button>
                        )}
                    </div>
                )}
            </div>

            <div className='mt-4 pt-4 border-t'>
                <div className='flex justify-between items-center'>
                    <span className='text-sm text-gray-500'>Equity</span>
                    <span
                        className={`text-2xl font-bold ${
                            isUnderwater ? 'text-red-600' : 'text-green-600'
                        }`}
                    >
                        ${asset.currentEquity.toLocaleString()}
                    </span>
                </div>
            </div>

            {(onEdit || onDelete) && (
                <div className='mt-4 pt-4 border-t flex gap-2'>
                    {onEdit && (
                        <button
                            onClick={() => onEdit(asset)}
                            className='flex-1 bg-blue-50 text-blue-600 py-2 px-4 rounded-md hover:bg-blue-100 transition text-sm font-medium'
                        >
                            Edit
                        </button>
                    )}
                    {onDelete && (
                        <button
                            onClick={() => onDelete(asset.id)}
                            className='flex-1 bg-red-50 text-red-600 py-2 px-4 rounded-md hover:bg-red-100 transition text-sm font-medium'
                        >
                            Delete
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}
