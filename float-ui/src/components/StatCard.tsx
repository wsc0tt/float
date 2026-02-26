interface StatCardProps {
    label: string
    value: string
    trend?: 'up' | 'down' | 'neutral'
}

export default function StatCard({
    label,
    value,
    trend = 'neutral',
}: StatCardProps) {
    return (
        <div className='bg-white rounded-lg shadow p-6'>
            <p className='text-sm text-gray-500 mb-2'>{label}</p>
            <p
                className={`text-3xl font-bold ${
                    trend === 'up'
                        ? 'text-green-600'
                        : trend === 'down'
                          ? 'text-red-600'
                          : 'text-gray-900'
                }`}
            >
                {value}
            </p>
        </div>
    )
}
