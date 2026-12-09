import { requireSuper } from "@/lib/guards";
import { getAssessmentConfigs, getSettings } from "@/lib/settings";
import { LEVELS, LEVEL_LABEL } from "@/lib/content-types";
import { PageHeader } from "@/components/ui";
import { ActionForm } from "@/components/ActionForm";
import { saveAssessmentRulesAction } from "../actions";

export const metadata = { title: "Assessment Rules" };

export default async function SettingsPage() {
  await requireSuper();
  const [cfg, s] = await Promise.all([getAssessmentConfigs(), getSettings()]);
  return (
    <>
      <PageHeader title="Assessment Rules" subtitle="Applies to new attempts. Past attempts keep the pass mark they were taken with." />
      <div className="card max-w-4xl">
        <ActionForm action={saveAssessmentRulesAction} submit="Save rules" className="space-y-6">
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Level</th><th>Pass mark (%)</th><th>Questions</th><th>Duration (min)</th><th>Max attempts (0 = unlimited)</th></tr></thead>
              <tbody>
                {LEVELS.map((l) => (
                  <tr key={l}>
                    <td className="font-semibold">{LEVEL_LABEL[l]}</td>
                    <td><input name={`${l}.passMark`} type="number" min={1} max={100} defaultValue={cfg[l].passMark} className="input w-24" /></td>
                    <td><input name={`${l}.questionCount`} type="number" min={1} max={200} defaultValue={cfg[l].questionCount} className="input w-24" /></td>
                    <td><input name={`${l}.durationMinutes`} type="number" min={1} max={300} defaultValue={cfg[l].durationMinutes} className="input w-24" /></td>
                    <td><input name={`${l}.maxAttempts`} type="number" min={0} max={100} defaultValue={cfg[l].maxAttempts} className="input w-24" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <label className="label">Level required to qualify a chapter</label>
            <select name="qualifyingLevel" defaultValue={s.qualifyingLevel} className="input max-w-sm">
              <option value="INTERMEDIATE">Intermediate (passing Hard also qualifies)</option>
              <option value="HARD">Hard only</option>
            </select>
            <p className="mt-1 text-xs text-slate-500">Easy can never qualify a chapter.</p>
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="requireAllSections" defaultChecked={s.requireAllSections} /> Students must open every study section before marking a chapter complete</label>
        </ActionForm>
      </div>
    </>
  );
}
