'use client'

import { useRef, forwardRef, useState } from 'react'

interface TextareaWithAttachmentProps {
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
}

const TextareaWithAttachment = forwardRef<HTMLTextAreaElement, TextareaWithAttachmentProps>(({ onChange }, ref) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])

  const handlePlusClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const newFiles = Array.from(files)
      setAttachedFiles(prev => [...prev, ...newFiles])
    }
    // Reset input to allow selecting the same file again
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleRemoveFile = (indexToRemove: number) => {
    setAttachedFiles(prev => prev.filter((_, index) => index !== indexToRemove))
  }

  return (
    <div className="rounded-xl border border-gray-200 hover:border-green-500 p-4 transition-colors duration-300">
      {attachedFiles.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {attachedFiles.map((file, index) => (
            <div
              key={index}
              className="relative inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 rounded-lg border border-green-200"
            >
              <span className="text-sm text-green-600 truncate max-w-[200px]">
                {file.name}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveFile(index)}
                className="flex-shrink-0 text-gray-500 hover:text-gray-700 transition-colors"
                aria-label="Remove file"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="relative">
        <textarea
          ref={ref}
          onChange={onChange}
          placeholder="Kirjoita viestisi tähän"
          className="w-full rounded-xl focus:outline-none focus:ring-0 focus:shadow-none resize-none text-gray-900 placeholder-gray-400"
          style={{ height: '90px' }}
          rows={6}
        />
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileChange}
          className="hidden"
          aria-label="File input"
        />
      </div>
      <div className="mt-2 flex items-start">
        <div className="relative group">
          <button
            type="button"
            onClick={handlePlusClick}
            className="text-gray-900 hover:bg-gray-200 rounded-full p-1.5 transition-all duration-200 flex items-center justify-center"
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
              Liitä tiedostoja
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

TextareaWithAttachment.displayName = 'TextareaWithAttachment'

export default TextareaWithAttachment

