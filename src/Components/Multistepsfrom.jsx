import React, { useState } from 'react'
import { Check, Eye, EyeOff } from 'lucide-react'

function MultistepsForm() {
  const [error, setError] = useState('')
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    username: '',
    password: '',
    confirmPassword: ''
  })

  const totalSteps = 3

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  // Validate Step 1
  const handleStep1 = (e) => {
    e.preventDefault()
    const { name, email, number } = formData
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^[0-9]{10}$/
    if (!name || !email || !number) {
      setError('⚠️ Please fill in all fields.')
    } else if (!emailRegex.test(email)) {
      setError('⚠️ Invalid email format.')
    } else if (!phoneRegex.test(number)) {
      setError('⚠️ Invalid phone number format.')
    } else {    
      setError('')
      nextStep()
    }
  }

  // Validate Step 2
  const handleStep2 = (e) => {
    e.preventDefault()
    const { username, password, confirmPassword } = formData
    if (!username || !password || !confirmPassword) {
      setError('Please fill in all fields.')
    } else if (password.length < 6) {
      setError('Password must be at least 6 characters.')
    } else if (password !== confirmPassword) {
      setError('Passwords do not match.')
    } else {
      setError('')
      nextStep()
    }
  }

  // Final submit
  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-200 px-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md p-8 flex flex-col">
         <div className='flex justify-center mb-4'>
          <h1 className='text-2xl font-bold'> Sign Up 🔏</h1>
         </div>
        {/* Progress */}
        {!isSubmitted && (
          <div className="flex justify-center  mb-8 w-full  ml-20  ">
            {Array.from({ length: totalSteps }, (_, i) => {
              const stepNum = i + 1
              const isCompleted = step > stepNum
              const isActive = step === stepNum
              return (
                <div key={stepNum} className="relative flex-1 flex    items-center">   
                  <div
                    className={`w-10 h-10 flex items-center justify-center rounded-full font-medium transition-all duration-300
                      ${isActive ? 'bg-blue-500 text-white shadow-md' :
                        isCompleted ? 'bg-green-500 text-white' :
                        'border border-gray-300 text-gray-600'}`}
                  >
                    {isCompleted ? <Check size={16} /> : stepNum}
                  </div>
                  {stepNum < totalSteps && (
                    <div
                      className={`absolute top-1/2 left-full w-full h-2px -translate-y-1/2 transition-all duration-300
                        ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}`}
                      style={{ left: 'calc(100% + 10px)' }}
                    />
                  )}
                 { stepNum !==3 && <div className=' flex-1  text-center w-full text-sm '>
                    <div className={`h-px   ${isCompleted?"bg-green-500":isActive ? "bg-blue-500" : "bg-gray-300"
                    } `}></div>
                  </div>
            }
                </div>
              )
            })}
          </div>
        )}

        {/* Step Content */}
        {!isSubmitted && step === 1 && (
          <form onSubmit={handleStep1} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 rounded border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition mt-1"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 rounded border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition mt-1"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium">Phone Number</label>
              <input
                type="text"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="w-full p-3 rounded border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition mt-1"
              />
            </div>

            {error && <p className="text-red-500">{error}</p>}

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={prevStep}
                disabled={step === 1}
                className="px-6 py-1 border border-blue-300 rounded bg-white text-black disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="submit"
                className="px-6 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Next
              </button>
            </div>
          </form>
        )}

        {!isSubmitted && step === 2 && (
          <form onSubmit={handleStep2} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium">Username</label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full p-3 rounded border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition mt-1"
              />
            </div>

            <div className="relative">
              <label className="block text-gray-700 font-medium">Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full p-3 rounded border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition mt-1 pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-10 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="relative">
              <label className="block text-gray-700 font-medium">Confirm Password</label>
              <input
                type={showConfirm ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full p-3 rounded border border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition mt-1 pr-10"
              />
              <button
                type="button"
                className="absolute right-3 top-10 text-gray-500"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && <p className="text-red-500">{error}</p>}

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-3 border border-blue-300 rounded bg-white text-black"
              >
                Previous
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Next
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Review */}
        {!isSubmitted && step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-green-600 text-center">Review Your Details</h2>
            <div className="space-y-2">
              <p><strong>Full Name:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone Number:</strong> {formData.number}</p>
              <p><strong>Username:</strong> {formData.username}</p>
            </div>

            <div className="flex justify-between mt-4">
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-1 border border-blue-300 rounded bg-white text-black"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        {/* Success Screen */}
        {isSubmitted && (
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-green-600">✅ Success!</h2>
            <p className="text-gray-700">Your form has been submitted successfully.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MultistepsForm
