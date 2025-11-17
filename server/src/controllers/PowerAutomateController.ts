import { formIssueJson } from '../services/formIssueJson';
import { controller } from '../utils/controllerWrapper';
import { uploadToDropbox } from '../services/uploadToDropbox';
export const handleSendIssue = controller(async (req, res) => {
  const data = req.body;
  const { fileName, buffer } = formIssueJson(data);

  await uploadToDropbox(fileName, buffer);

  res.json({ ok: true });
});
