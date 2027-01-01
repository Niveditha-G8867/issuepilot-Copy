import CodeChecker from '../components/CodeChecker.jsx';
import BugForm from '../components/BugForm.jsx';
import { bugApi } from '../services/bugApi.js';

export default function ReportBug() {
  return (
    <>
      <h1>Report a bug</h1>
      <BugForm submitLabel="Submit bug" onSubmit={bugApi.create} />
      <CodeChecker />
    </>
  );
}