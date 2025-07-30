"use client"

import { useEffect, useState } from "react"

export function Preloader() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsVisible(false), 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 200)

    return () => clearInterval(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[9999] bg-white dark:bg-black flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-yellow-400 rotate-45"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border-2 border-yellow-400 rounded-full"></div>
        <div className="absolute bottom-20 left-32 w-12 h-12 border-2 border-yellow-400"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 border-2 border-yellow-400 rotate-12"></div>
      </div>

      {/* Clouds */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="cloud cloud-1 absolute top-20 -left-20 w-32 h-16 bg-gray-200 dark:bg-gray-800 rounded-full opacity-30"></div>
        <div className="cloud cloud-2 absolute top-40 -left-40 w-24 h-12 bg-gray-200 dark:bg-gray-800 rounded-full opacity-20"></div>
        <div className="cloud cloud-3 absolute top-60 -left-32 w-28 h-14 bg-gray-200 dark:bg-gray-800 rounded-full opacity-25"></div>
      </div>

      {/* Main Content */}
      <div className="text-center z-10">
        {/* Plane Animation */}
        <div className="relative mb-12 h-32">
          <div className="plane-container absolute left-0 top-1/2 transform -translate-y-1/2">
            <div className="plane relative">
              {/* Plane Body */}
              <div className="w-16 h-4 bg-yellow-400 rounded-full relative">
                {/* Wings */}
                <div className="absolute -top-2 left-4 w-8 h-1 bg-yellow-400 rounded"></div>
                <div className="absolute -bottom-2 left-4 w-8 h-1 bg-yellow-400 rounded"></div>
                {/* Tail */}
                <div className="absolute -right-2 top-0 w-4 h-4 bg-yellow-400 transform rotate-45"></div>
                {/* Window */}
                <div className="absolute top-1 left-2 w-2 h-2 bg-black dark:bg-white rounded-full"></div>
              </div>
              {/* Trail */}
              <div className="trail absolute right-full top-1/2 transform -translate-y-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent to-yellow-400 opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Taking Off...</h2>
          <p className="text-gray-600 dark:text-gray-400">Preparing your Digital Experience</p>
        </div>

        {/* Progress Bar */}
        <div className="w-80 max-w-sm mx-auto mb-6">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Loading</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2">
          <div className="dot w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></div>
          <div
            className="dot w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="dot w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>
      </div>

      <style jsx>{`
        .plane-container {
          animation: fly 3s ease-in-out infinite;
        }
        
        .plane {
          animation: float 2s ease-in-out infinite alternate;
        }
        
        .trail {
          animation: trail 1s ease-in-out infinite;
        }
        
        .cloud-1 {
          animation: float-cloud 8s ease-in-out infinite;
        }
        
        .cloud-2 {
          animation: float-cloud 10s ease-in-out infinite reverse;
        }
        
        .cloud-3 {
          animation: float-cloud 12s ease-in-out infinite;
        }
        
        @keyframes fly {
          0% { transform: translateX(-100px) translateY(0px); }
          50% { transform: translateX(calc(80vw - 50px)) translateY(-20px); }
          100% { transform: translateX(-100px) translateY(0px); }
        }
        
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          100% { transform: translateY(-5px) rotate(2deg); }
        }
        
        @keyframes trail {
          0% { opacity: 0.6; transform: scaleX(1); }
          50% { opacity: 0.3; transform: scaleX(1.2); }
          100% { opacity: 0.6; transform: scaleX(1); }
        }
        
        @keyframes float-cloud {
          0% { transform: translateX(0px) translateY(0px); }
          33% { transform: translateX(20px) translateY(-10px); }
          66% { transform: translateX(-10px) translateY(5px); }
          100% { transform: translateX(0px) translateY(0px); }
        }
      `}</style>
    </div>
  )
}
