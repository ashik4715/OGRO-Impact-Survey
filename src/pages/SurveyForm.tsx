import { useState } from 'react'

const SurveyForm: React.FC = () => {
  const [_formData, _setFormData] = useState<Record<string, unknown>>({})

  return (
    <div className="survey-form">
      <h1>Survey</h1>
      {/* UI implementation to come - formData and setFormData will be used here */}
    </div>
  )
}

export default SurveyForm

