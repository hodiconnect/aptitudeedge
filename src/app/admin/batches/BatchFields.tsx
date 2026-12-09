type B = { id?: string; name?: string; academicYearId?: string | null; department?: string | null; semester?: number | null; maxStrength?: number; startDate?: Date | null; endDate?: Date | null };
const d = (x?: Date | null) => (x ? x.toISOString().slice(0, 10) : "");

export function BatchFields({ b = {}, years }: { b?: B; years: { id: string; name: string }[] }) {
  return (
    <>
      {b.id && <input type="hidden" name="id" value={b.id} />}
      <div className="sm:col-span-2"><label className="label">Batch name *</label><input name="name" defaultValue={b.name} className="input" required placeholder="e.g. CSE 2027 – Batch A" /></div>
      <div><label className="label">Academic year</label>
        <select name="academicYearId" defaultValue={b.academicYearId ?? ""} className="input"><option value="">—</option>{years.map((y) => <option key={y.id} value={y.id}>{y.name}</option>)}</select></div>
      <div><label className="label">Department</label><input name="department" defaultValue={b.department ?? ""} className="input" /></div>
      <div><label className="label">Semester</label><input name="semester" type="number" min={1} max={8} defaultValue={b.semester ?? ""} className="input" /></div>
      <div><label className="label">Maximum strength</label><input name="maxStrength" type="number" min={1} defaultValue={b.maxStrength ?? 60} className="input" /></div>
      <div><label className="label">Start date</label><input name="startDate" type="date" defaultValue={d(b.startDate)} className="input" /></div>
      <div><label className="label">End date</label><input name="endDate" type="date" defaultValue={d(b.endDate)} className="input" /></div>
    </>
  );
}
