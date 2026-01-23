import { jsPDF } from 'jspdf';
import Papa from 'papaparse';
import type { ScenarioRun, AuditEntry } from './models';

// From export.ts
export function exportCSV(runs: ScenarioRun[]) {
  const data = runs.map(run => ({
    'Run ID': run.id,
    'Scenario': run.scenarioId,
    'Start Time': new Date(run.startTime).toISOString(),
    'End Time': new Date(run.endTime).toISOString(),
    'Peak Risk': run.summary.peakRisk,
    'Average Risk': run.summary.averageRisk,
    'Risk Trend': run.summary.riskTrend,
    'Timeline Points': run.timeline.length,
  }));

  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', 'simulation_summary.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportPDF(runs: ScenarioRun[]) {
    const doc = new jsPDF();
    
    doc.text("Simulation Run Summary", 10, 10);
    
    runs.forEach((run, index) => {
        const y = 20 + index * 40;
        doc.text(`Run ID: ${run.id}`, 10, y);
        doc.text(`Scenario: ${run.scenarioId}`, 10, y + 5);
        doc.text(`Peak Risk: ${run.summary.peakRisk}%`, 10, y + 10);
        doc.text(`Average Risk: ${run.summary.averageRisk}%`, 10, y + 15);
    });
    
    doc.save("simulation_summary.pdf");
}

// From auditExport.ts
export function exportAuditCSV(auditLog: AuditEntry[]) {
  const data = auditLog.map(entry => ({
    'Timestamp': new Date(entry.timestamp).toISOString(),
    'Event': entry.event,
    'Details': entry.details || '',
    'Hash': entry.hash,
    'Previous Hash': entry.prevHash || 'null',
  }));

  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', 'audit_log.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportAuditJSON(auditLog: AuditEntry[]) {
  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(auditLog, null, 2)
  )}`;
  const link = document.createElement('a');
  link.href = jsonString;
  link.download = 'audit_log.json';
  link.click();
}
