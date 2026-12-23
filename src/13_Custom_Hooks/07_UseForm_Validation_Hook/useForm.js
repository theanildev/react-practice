import { useState, useCallback } from 'react';

/**
 * Generic controlled form hook with validation, touched tracking, submit guard, and reset.
 */
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const runValidation = useCallback(
    (nextValues) => (typeof validate === 'function' ? validate(nextValues) : {}),
    [validate]
  );

  const handleChange = useCallback(
    (event) => {
      const { name, type, value, checked } = event.target;
      const fieldValue = type === 'checkbox' ? checked : value;

      setValues((prev) => {
        const nextValues = { ...prev, [name]: fieldValue };
        // Re-validate immediately once the user has interacted with this field
        if (touched[name]) {
          setErrors(runValidation(nextValues));
        }
        return nextValues;
      });
    },
    [runValidation, touched]
  );

  const handleBlur = useCallback(
    (event) => {
      const { name } = event.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors(runValidation(values));
    },
    [runValidation, values]
  );

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();

      // Mark every field touched so validation messages are visible
      const allTouched = Object.keys(values).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {});
      setTouched(allTouched);

      const nextErrors = runValidation(values);
      setErrors(nextErrors);

      if (Object.keys(nextErrors).length === 0 && typeof onSubmit === 'function') {
        onSubmit(values);
      }
    },
    [onSubmit, runValidation, values]
  );

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    isValid: Object.keys(runValidation(values)).length === 0,
  };
}
