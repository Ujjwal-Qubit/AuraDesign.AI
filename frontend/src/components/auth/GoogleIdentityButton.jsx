import { useEffect, useRef, useState } from 'react'
import { withApiBase } from '../../lib/apiBaseUrl'

const GIS_SCRIPT_SRC = 'https://accounts.google.com/gsi/client'

function loadGoogleScript() {
  if (window.google?.accounts?.id) return Promise.resolve()

  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GIS_SCRIPT_SRC}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('Failed to load Google Identity Services')), { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = GIS_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load Google Identity Services'))
    document.head.appendChild(script)
  })
}

export default function GoogleIdentityButton({
  onSuccess,
  onError,
  text = 'continue_with',
  theme = 'filled_black',
  size = 'large',
  shape = 'pill',
  width = 320,
  className = '',
}) {
  const buttonRef = useRef(null)
  const initializedRef = useRef(false)
  const onSuccessRef = useRef(onSuccess)
  const onErrorRef = useRef(onError)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    onSuccessRef.current = onSuccess
    onErrorRef.current = onError
  }, [onSuccess, onError])

  useEffect(() => {
    let cancelled = false

    if (initializedRef.current) return () => {
      cancelled = true
    }

    const init = async () => {
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
      if (!clientId) {
        const msg = 'Missing Google client id. Set VITE_GOOGLE_CLIENT_ID in frontend .env.'
        setError(msg)
        onErrorRef.current?.(msg)
        return
      }

      try {
        await loadGoogleScript()
        if (cancelled) return

        if (!window.google?.accounts?.id) {
          throw new Error('Google Identity Services not available')
        }

        // Initialize GIS once per page. Multiple component instances should
        // only call `renderButton` and not re-initialize the library which
        // causes duplicate-initialize warnings and can break popup messaging.
        if (!window.__aura_gis_initialized) {
          window.__aura_gis_initialized = true
          window.google.accounts.id.initialize({
          client_id: clientId,
          ux_mode: 'popup',
          callback: async (response) => {
            if (!response?.credential) {
              const msg = 'Google did not return a credential token'
              setError(msg)
              onErrorRef.current?.(msg)
              return
            }

            setError('')
            setLoading(true)
            try {
              const res = await fetch(withApiBase('/auth/google'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ credential: response.credential }),
              })

              const data = await res.json().catch(() => ({}))
              if (!res.ok) {
                throw new Error(data?.error || 'Google authentication failed')
              }

              onSuccessRef.current?.(data?.data?.user ?? null, data)
            } catch (err) {
              const msg = err?.message || 'Google authentication failed'
              setError(msg)
              onErrorRef.current?.(msg)
            } finally {
              setLoading(false)
            }
          },
          })
        }

        if (buttonRef.current) {
          buttonRef.current.innerHTML = ''
          // Always render a button for this instance — renderButton is
          // safe to call multiple times as long as initialize was called once.
          window.google.accounts.id.renderButton(buttonRef.current, {
            theme,
            size,
            text,
            shape,
            width,
          })
        }
      } catch (err) {
        const msg = err?.message || 'Failed to initialize Google login'
        setError(msg)
        onErrorRef.current?.(msg)
      }
    }

    init()

    return () => {
      cancelled = true
      if (buttonRef.current) buttonRef.current.innerHTML = ''
    }
  }, [text, theme, size, shape, width])

  return (
    <div className={className}>
      <div ref={buttonRef} />
      {loading && <p className="text-xs text-aura-muted mt-2 text-center">Signing in...</p>}
      {error && <p className="text-xs text-aura-error mt-2 text-center">{error}</p>}
    </div>
  )
}
