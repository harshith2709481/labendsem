import { useState } from 'react'

export default function useForm(initialValues = {}, onSubmit) {
  const [values, setValues] = useState(initialValues)

  function handleChange(e) {
    const { name, type, value, checked } = e.target
    const next = type === 'checkbox' ? checked : value
    setValues((v) => ({ ...v, [name]: next }))
    console.log(`[useForm] change: ${name} =`, next)
  }

  function handleSubmit(e) {
    if (e && e.preventDefault) e.preventDefault()
    console.log('[useForm] submit:', values)
    if (typeof onSubmit === 'function') onSubmit(values)
  }

  function reset(newValues = initialValues) {
    setValues(newValues)
  }

  return {
    values,
    handleChange,
    handleSubmit,
    reset,
    setValues,
  }
}
