import { useState } from 'react'

const SurveyForm: React.FC = () => {
  const [formData, setFormData] = useState<Record<string, unknown>>({})

  return (
    <div className="survey-form">
      <h1>Survey</h1>
      {/* UI implementation to come */}
    </div>
  )
}

export default SurveyForm

