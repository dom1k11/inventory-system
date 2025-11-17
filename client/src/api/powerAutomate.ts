import { apiWrapper } from "../utils/apiWrapper";


export async function sendIssue(issueData) {
  return apiWrapper(`/issues`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(issueData),
  });
}
