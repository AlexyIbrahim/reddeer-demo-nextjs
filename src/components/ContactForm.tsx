'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import useWeb3Forms from '@web3forms/react'
import { Send } from 'lucide-react'

export default function ContactForm() {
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
      from_name: 'RedDeer Website',
      subject: 'New Contact Message from RedDeer.ai',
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
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
        <input
          type="checkbox"
          id="botcheck"
          className="hidden"
          style={{ display: 'none' }}
          {...register('botcheck')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-base-content mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your full name"
              className={`input input-bordered w-full ${
                errors.name ? 'input-error' : ''
              }`}
              {...register('name', {
                required: 'Full name is required',
                maxLength: 80,
              })}
            />
            {errors.name && (
              <div className="mt-1 text-error text-sm">
                {errors.name.message?.toString()}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-base-content mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              placeholder="your@email.com"
              className={`input input-bordered w-full ${
                errors.email ? 'input-error' : ''
              }`}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: 'Please enter a valid email',
                },
              })}
            />
            {errors.email && (
              <div className="mt-1 text-error text-sm">
                {errors.email.message?.toString()}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-base-content mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="+1 (555) 000-0000"
              className={`input input-bordered w-full ${
                errors.phone ? 'input-error' : ''
              }`}
              {...register('phone', {
                pattern: {
                  value: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
                  message: 'Please enter a valid phone number',
                },
              })}
            />
            {errors.phone && (
              <div className="mt-1 text-error text-sm">
                {errors.phone.message?.toString()}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-base-content mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              placeholder="Project inquiry, consultation, etc."
              className="input input-bordered w-full"
              {...register('subject')}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-base-content mb-2">
            Message *
          </label>
          <textarea
            id="message"
            placeholder="Tell us about your project..."
            rows={6}
            className={`textarea textarea-bordered w-full resize-none ${
              errors.message ? 'textarea-error' : ''
            }`}
            {...register('message', {
              required: 'Message is required',
            })}
          />
          {errors.message && (
            <div className="mt-1 text-error text-sm">
              {errors.message.message?.toString()}
            </div>
          )}
        </div>

        <div className="text-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary btn-lg gap-2 min-w-[200px]"
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </button>
        </div>
      </form>

      {isSubmitSuccessful && isSuccess && (
        <div className="alert alert-success mt-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{message || 'Message sent successfully! We\'ll get back to you soon.'}</span>
        </div>
      )}
      
      {isSubmitSuccessful && !isSuccess && (
        <div className="alert alert-error mt-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{message || 'Something went wrong. Please try again later.'}</span>
        </div>
      )}
    </div>
  )
}