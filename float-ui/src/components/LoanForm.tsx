import { useForm } from 'react-hook-form'
import type { Loan } from '../services/api'

export interface CreateLoanDto {
    assetId: number
    originalAmount: number
    currentBalance: number
    interestRate: number
    monthlyPayment: number
    startDate: string
    termMonths: number
}

interface LoanFormProps {
    assetId: number
    loan?: Loan
    onSubmit: (loan: CreateLoanDto) => void
    onCancel: () => void
}

export default function LoanForm({
    assetId,
    loan,
    onSubmit,
    onCancel,
}: LoanFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateLoanDto>({
        defaultValues: loan
            ? {
                  assetId,
                  originalAmount: loan.originalAmount,
                  currentBalance: loan.currentBalance,
                  interestRate: loan.interestRate,
                  monthlyPayment: loan.monthlyPayment,
                  startDate: loan.startDate.split('T')[0],
                  termMonths: loan.termMonths,
              }
            : {
                  assetId,
                  originalAmount: 0,
                  currentBalance: 0,
                  interestRate: 0,
                  monthlyPayment: 0,
                  startDate: new Date().toISOString().split('T')[0],
                  termMonths: 60,
              },
    })

    const onSubmitForm = (data: CreateLoanDto) => {
        onSubmit({
            ...data,
            startDate: new Date(data.startDate).toISOString(),
        })
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmitForm)}
            className='bg-white rounded-lg shadow p-6'
        >
            <h2 className='text-2xl font-bold mb-6'>
                {loan ? 'Edit Loan' : 'Add Loan'}
            </h2>

            <div className='space-y-4'>
                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Original Amount
                        </label>
                        <input
                            type='number'
                            {...register('originalAmount', {
                                required: 'Original amount is required',
                                min: { value: 0, message: 'Must be positive' },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='20000'
                        />
                        {errors.originalAmount && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.originalAmount.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Current Balance
                        </label>
                        <input
                            type='number'
                            {...register('currentBalance', {
                                required: 'Current balance is required',
                                min: { value: 0, message: 'Must be positive' },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='18000'
                        />
                        {errors.currentBalance && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.currentBalance.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Interest Rate (%)
                        </label>
                        <input
                            type='number'
                            step='0.01'
                            {...register('interestRate', {
                                required: 'Interest rate is required',
                                min: { value: 0, message: 'Must be positive' },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='5.5'
                        />
                        {errors.interestRate && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.interestRate.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Monthly Payment
                        </label>
                        <input
                            type='number'
                            {...register('monthlyPayment', {
                                required: 'Monthly payment is required',
                                min: { value: 0, message: 'Must be positive' },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='377'
                        />
                        {errors.monthlyPayment && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.monthlyPayment.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className='grid grid-cols-2 gap-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Start Date
                        </label>
                        <input
                            type='date'
                            {...register('startDate', {
                                required: 'Start date is required',
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                        />
                        {errors.startDate && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.startDate.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                            Term (months)
                        </label>
                        <input
                            type='number'
                            {...register('termMonths', {
                                required: 'Term is required',
                                min: {
                                    value: 1,
                                    message: 'Must be at least 1 month',
                                },
                            })}
                            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            placeholder='60'
                        />
                        {errors.termMonths && (
                            <p className='text-red-600 text-sm mt-1'>
                                {errors.termMonths.message}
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
                    {loan ? 'Update Loan' : 'Add Loan'}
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
