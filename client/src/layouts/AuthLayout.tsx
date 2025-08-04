import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary-600">MySkill Clone</h1>
          <p className="text-secondary-600 mt-2">Platform pembelajaran terbaik untuk skill development</p>
        </div>
        
        <div className="card p-6 shadow-lg">
          <Outlet />
        </div>
        
        <div className="text-center mt-6 text-sm text-secondary-500">
          © 2024 MySkill Clone. All rights reserved.
        </div>
      </motion.div>
    </div>
  )
}

export default AuthLayout