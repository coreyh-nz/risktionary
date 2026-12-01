import { redirect } from "next/navigation"

const SurveyPage = () => {
  redirect(process.env.SURVEY_REDIRECT_URL ?? "")
}

export default SurveyPage
