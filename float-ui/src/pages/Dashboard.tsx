import { useQuery } from '@tanstack/react-query'
import { assetsApi } from '../services/api'
import AssetCard from '../components/AssetCard'
import StatCard from '../components/StatCard'

export default function Dashboard() {
    const {
        data: assets,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['assets'],
        queryFn: assetsApi.getAll,
    })

    if (isLoading) {
        return (
            <div className='p-8'>
                <p className='text-gray-500'>Loading...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className='p-8'>
                <p className='text-red-600'>Error loading assets</p>
            </div>
        )
    }

    const totalEquity =
        assets?.reduce((sum, asset) => sum + asset.currentEquity, 0) || 0
    const totalAssetValue =
        assets?.reduce((sum, asset) => sum + asset.currentValue, 0) || 0
    const totalDebt =
        assets?.reduce(
            (sum, asset) => sum + (asset.loan?.currentBalance || 0),
            0,
        ) || 0

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-7xl mx-auto p-8'>
                <h1 className='text-4xl font-bold mb-8'>Dashboard</h1>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
                    <StatCard
                        label='Total Equity'
                        value={`$${totalEquity.toLocaleString()}`}
                        trend={totalEquity >= 0 ? 'up' : 'down'}
                    />
                    <StatCard
                        label='Total Assets'
                        value={`$${totalAssetValue.toLocaleString()}`}
                    />
                    <StatCard
                        label='Total Debt'
                        value={`$${totalDebt.toLocaleString()}`}
                        trend='down'
                    />
                </div>

                <div>
                    <h2 className='text-2xl font-bold mb-4'>Your Assets</h2>
                    {assets && assets.length > 0 ? (
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            {assets.map((asset) => (
                                <AssetCard key={asset.id} asset={asset} />
                            ))}
                        </div>
                    ) : (
                        <div className='bg-white rounded-lg shadow p-12 text-center'>
                            <p className='text-gray-500'>
                                No assets yet. Add your first asset to get
                                started.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
