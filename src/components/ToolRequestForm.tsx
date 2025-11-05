'use client'
import useWeb3Forms from '@web3forms/react'
import { Lightbulb, Send } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function ToolRequestForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm({
    mode: 'onTouched',
  })

  const [isSuccess, setIsSuccess] = useState(false)
  const [message, setMessage] = useState('')

  const { submit: onSubmit } = useWeb3Forms({
    access_key: '5acfb2d0-ee61-4b51-84a7-eda1d1624f1c',
    settings: {
      from_name: 'RedDeer Tools - Tool Request',
      subject: 'New Tool Request from RedDeer.ai',
    },
    onSuccess: (msg) => {
      setIsSuccess(true)
      setMessage(msg)
      reset()
    },
    onError: (msg) => {
      setIsSuccess(false)
      setMessage(msg)
    },
  })

  return (
    <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
      <div className="card-body">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Lightbulb className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-base-content">Request a New Tool</h3>
            <p className="text-sm text-base-content/60">Have an idea? Let us know what tool you need!</p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input
            type="checkbox"
            id="botcheck"
            className="hidden"
            style={{ display: 'none' }}
            {...register('botcheck')}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label htmlFor="name" className="label">
                <span className="label-text font-semibold">Your Name</span>
              </label>
              <input
                type="text"
                id="name"
                placeholder="John Doe"
                className={`input input-bordered ${errors.name ? 'input-error' : ''}`}
                {...register('name', { required: 'Name is required' })}
              />
              {errors.name && (
                <div className="mt-1 text-error text-sm">
                  {errors.name.message?.toString()}
                </div>
              )}
            </div>

            <div className="form-control">
              <label htmlFor="email" className="label">
                <span className="label-text font-semibold">Email (optional)</span>
              </label>
              <input
                type="email"
                id="email"
                placeholder="your@email.com"
                className="input input-bordered"
                {...register('email')}
              />
            </div>
          </div>

          <div className="form-control">
            <label htmlFor="toolName" className="label">
              <span className="label-text font-semibold">Tool Name *</span>
            </label>
            <input
              type="text"
              id="toolName"
              placeholder="e.g., Markdown Editor, UUID Generator, etc."
              className={`input input-bordered ${errors.toolName ? 'input-error' : ''}`}
              {...register('toolName', { required: 'Tool name is required' })}
            />
            {errors.toolName && (
              <div className="mt-1 text-error text-sm">
                {errors.toolName.message?.toString()}
              </div>
            )}
          </div>

          <div className="form-control">
            <label htmlFor="description" className="label">
              <span className="label-text font-semibold">Description *</span>
            </label>
            <textarea
              id="description"
              placeholder="Describe what this tool should do and how it would help you..."
              rows={4}
              className={`textarea textarea-bordered ${errors.description ? 'textarea-error' : ''}`}
              {...register('description', { required: 'Description is required' })}
            />
            {errors.description && (
              <div className="mt-1 text-error text-sm">
                {errors.description.message?.toString()}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary btn-block gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Request
              </>
            )}
          </button>
        </form>

        {isSubmitSuccessful && isSuccess && (
          <div className="alert alert-success mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{message || 'Thank you! We\'ll review your request and consider building it.'}</span>
          </div>
        )}
        
        {isSubmitSuccessful && !isSuccess && (
          <div className="alert alert-error mt-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{message || 'Something went wrong. Please try again later.'}</span>
          </div>
        )}
      </div>
    </div>
  )
}

