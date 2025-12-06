'use client'

import { useRef, forwardRef } from 'react'

interface TextareaWithAttachmentProps {
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
}

const TextareaWithAttachment = forwardRef<HTMLTextAreaElement, TextareaWithAttachmentProps>(({ onChange }, ref) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePlusClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      // Handle file attachment logic here
      console.log('Files selected:', files)
    }
  }

  return (
    <div className="relative">
      <textarea
        ref={ref}
        onChange={onChange}
        placeholder="Kirjoita viestisi tähän"
        className="w-full px-4 py-3 rounded-xl border border-gray-200 hover:border-green-500 focus:border-green-500 focus:outline-none focus:ring-0 focus:shadow-none transition-colors duration-300 resize-none min-h-[150px] text-gray-900 placeholder-gray-400"
        rows={6}
      />
      <div className="absolute bottom-[4px] left-[1px] right-[1px] h-12 bg-white pointer-events-none z-0 rounded-b-xl"></div>
      <div className="absolute bottom-3 left-4 group z-10">
        <button
          type="button"
          onClick={handlePlusClick}
          className="text-gray-900 hover:bg-gray-200 rounded-full p-1.5 transition-all duration-200 flex items-center justify-center pointer-events-auto z-10"
          aria-label="Attach file"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </button>
        <div className="absolute top-full left-0 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
          <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg">
            Add files and more
          </div>
        </div>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="hidden"
        aria-label="File input"
      />
    </div>
  )
})

TextareaWithAttachment.displayName = 'TextareaWithAttachment'

export default TextareaWithAttachment

