import { useForm } from 'react-hook-form'
import type { CreateAssetDto, Asset } from '../services/api'

interface AssetFormProps {
    asset?: Asset // if provided, edit
    onSubmit: (asset: CreateAssetDto) => void
    onCancel: () => void
}

export default function AssetForm({
    asset,
    onSubmit,
    onCancel,
}: AssetFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateAssetDto>({
        defaultValues: asset
            ? {
                  name: asset.name,
                  type: asset.type,
                  purchasePrice: asset.purchasePrice,
                  currentValue: asset.currentValue,
                  purchaseDate: asset.purchaseDate.split('T')[0],
                  annualDepreciationRate: -asset.annualDepreciationRate, // FLIP SIGN
              }
            : {
                  name: '',
                  type: 'Vehicle',
                  purchasePrice: 0,
                  currentValue: 0,
                  purchaseDate: new Date().toISOString().split('T')[0],
                  annualDepreciationRate: 0,
              },
    })

    const onSubmitForm = (data: CreateAssetDto) => {
        onSubmit({
            ...data,
            purchaseDate: new Date(data.purchaseDate).toISOString(),
            annualDepreciationRate: -data.annualDepreciationRate, // FLIP SIGN
        })
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmitForm)}
            className='bg-white rounded-lg shadow p-6'
        >
            <h2 className='text-2xl font-bold mb-6'>
                {asset ? 'Edit Asset' : 'Add New Asset'}
            </h2>

            <div className='space-y-4'>
                <div>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Asset Name
                    </label>
                    <input
                        {...register('name', { required: 'Name is required' })}
                        className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                        placeholder='e.g., 2022 Honda Civic'
                    />
                    {errors.name && (
                        <p className='text-red-600 text-sm mt-1'>
                            {errors.name.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                        Type
                    </label>
                    <select
                        {...register('type')}
                        className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                    >
                        <option value='Home'>Home</option>
                        <option value='Vehicle'>Vehicle</option>
                        <option value='Equipment'>Equipment</option>
                        <option value='Other'>Other</option>
                    </select>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Purchase Price
                        </label>
                        <input
                            type='number'
                            {...register('purchasePrice', {
                                required: 'Purchase price is required',
                                min: { value: 0, message: 'Must be positive' },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='28000'
                        />
                        {errors.purchasePrice && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.purchasePrice.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Current Value
                        </label>
                        <input
                            type='number'
                            {...register('currentValue', {
                                required: 'Current value is required',
                                min: { value: 0, message: 'Must be positive' },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='24000'
                        />
                        {errors.currentValue && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.currentValue.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Purchase Date
                        </label>
                        <input
                            type='date'
                            {...register('purchaseDate', {
                                required: 'Date is required',
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                        {errors.purchaseDate && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.purchaseDate.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Annual Growth Rate (%)
                            <span className='text-xs text-gray-500 ml-1'>
                                Positive for appreciation, negative for
                                depreciation
                            </span>
                        </label>
                        <input
                            type='number'
                            step='0.1'
                            {...register('annualDepreciationRate', {
                                required: 'Growth rate is required',
                                min: {
                                    value: -100,
                                    message: 'Cannot be less than -100%',
                                },
                                max: {
                                    value: 100,
                                    message: 'Cannot exceed 100%',
                                },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='5 for appreciation, -15 for depreciation'
                        />
                        {errors.annualDepreciationRate && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.annualDepreciationRate.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className='flex gap-3 mt-6'>
                <button
                    type='submit'
                    className='flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition'
                >
                    {asset ? 'Update Asset' : 'Add Asset'}
                </button>
                <button
                    type='button'
                    onClick={onCancel}
                    className='flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition'
                >
                    Cancel
                </button>
            </div>
        </form>
    )
}
