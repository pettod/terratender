'use client'

import { useRef, forwardRef, useState, useEffect } from 'react'

interface TextareaWithAttachmentProps {
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  error?: boolean
  language?: 'fi' | 'en'
}

const TextareaWithAttachment = forwardRef<HTMLTextAreaElement, TextareaWithAttachmentProps>(({ onChange, error, language = 'fi' }, ref) => {
  const translations = {
    fi: {
      placeholder: 'Kirjoita viestisi tähän',
      dropFiles: 'Pudota tiedostot tähän',
      attachFiles: 'Liitä tiedostoja'
    },
    en: {
      placeholder: 'Write your message here',
      dropFiles: 'Drop files here',
      attachFiles: 'Attach files'
    }
  }
  
  const t = translations[language]
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const [draggedFiles, setDraggedFiles] = useState<File[]>([])
  const dragCounter = useRef(0)
  const dropHandledLocally = useRef(false)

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

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounter.current++
    // Mark that we're handling this drag locally
    dropHandledLocally.current = true
    if (e.dataTransfer.types.includes('Files')) {
      setIsDragging(true)
      const files = e.dataTransfer.files
      if (files.length > 0) {
        setDraggedFiles(Array.from(files))
      }
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    dragCounter.current--
    if (dragCounter.current === 0) {
      setIsDragging(false)
      setDraggedFiles([])
      dropHandledLocally.current = false
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Set flag immediately to prevent global handler from processing
    dropHandledLocally.current = true
    
    dragCounter.current = 0
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      const newFiles = Array.from(files)
      setAttachedFiles(prev => [...prev, ...newFiles])
      setDraggedFiles([])
    }

    // Reset flag after event propagation completes
    setTimeout(() => {
      dropHandledLocally.current = false
    }, 0)
  }

  // Global drag event handlers for dropping anywhere on the screen
  useEffect(() => {
    const handleGlobalDragEnter = (e: DragEvent) => {
      e.preventDefault()
      if (e.dataTransfer?.types.includes('Files')) {
        dragCounter.current++
        setIsDragging(true)
        const files = e.dataTransfer.files
        if (files.length > 0) {
          setDraggedFiles(Array.from(files))
        }
      }
    }

    const handleGlobalDragOver = (e: DragEvent) => {
      e.preventDefault()
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy'
      }
    }

    const handleGlobalDragLeave = (e: DragEvent) => {
      e.preventDefault()
      dragCounter.current--
      if (dragCounter.current === 0) {
        setIsDragging(false)
        setDraggedFiles([])
      }
    }

    const handleGlobalDrop = (e: DragEvent) => {
      e.preventDefault()
      
      // If the local handler already processed this drop, just reset state
      if (dropHandledLocally.current) {
        dragCounter.current = 0
        setIsDragging(false)
        setDraggedFiles([])
        dropHandledLocally.current = false
        return
      }

      // Only process files if drop happened outside the component
      dragCounter.current = 0
      setIsDragging(false)

      const files = e.dataTransfer?.files
      if (files && files.length > 0) {
        const newFiles = Array.from(files)
        setAttachedFiles(prev => [...prev, ...newFiles])
        setDraggedFiles([])
      }
    }

    document.addEventListener('dragenter', handleGlobalDragEnter)
    document.addEventListener('dragover', handleGlobalDragOver)
    document.addEventListener('dragleave', handleGlobalDragLeave)
    document.addEventListener('drop', handleGlobalDrop)

    return () => {
      document.removeEventListener('dragenter', handleGlobalDragEnter)
      document.removeEventListener('dragover', handleGlobalDragOver)
      document.removeEventListener('dragleave', handleGlobalDragLeave)
      document.removeEventListener('drop', handleGlobalDrop)
    }
  }, [])

  return (
    <>
      {isDragging && (
        <div
          className="fixed inset-0 bg-white/40 backdrop-blur-sm z-50 flex items-center justify-center"
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="text-center">
            <svg
              className="mx-auto h-24 w-24 text-green-500 mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="text-3xl font-semibold text-gray-900 mb-2">
              {t.dropFiles}
            </p>
            {draggedFiles.length > 0 && (
              <div className="mt-6 space-y-2 max-h-40 overflow-y-auto">
                {draggedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="text-base text-gray-700"
                  >
                    {file.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <div
        className={`rounded-xl border p-4 transition-colors duration-300 ${
          error
            ? 'border-red-500'
            : 'border-gray-200 hover:border-green-500'
        }`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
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
          placeholder={t.placeholder}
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
            className="text-gray-900 hover:bg-gray-200 rounded-full p-1.5 transition-all duration-100 flex items-center justify-center"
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
          <div className="absolute top-full left-0 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-100 pointer-events-none whitespace-nowrap">
            <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg">
              {t.attachFiles}
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  )
})

TextareaWithAttachment.displayName = 'TextareaWithAttachment'

export default TextareaWithAttachment

