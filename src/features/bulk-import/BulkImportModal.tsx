"use client";

import { Button } from "@/shared/components/Button/Button";
import { Modal } from "@/shared/components/Modal/Modal";
import { TextArea } from "@/shared/components/TextInput/TextInput";
import { liquidGlassInset } from "@/shared/styles/liquidGlass.classes";
import { useBulkImportModalPresenter } from "./useBulkImportModalPresenter";

type Props = {
  open: boolean;
  existingNouns: string[];
  onClose: () => void;
  onImport: (rows: { article: "der" | "die" | "das"; noun: string }[]) => void;
};

export function BulkImportModal(props: Props) {
  const p = useBulkImportModalPresenter(props.existingNouns, props.onImport);
  return (
    <Modal onClose={props.onClose} open={props.open}>
      <Modal.Header><h2 className="text-2xl font-black">Bulk add cards</h2></Modal.Header>
      <Modal.Body>
        <div className="grid gap-4">
          <TextArea
            label="Paste article/noun rows"
            onChange={(e) => p.setText(e.target.value)}
            placeholder={"der\tKurs\ndie\tStunde\ndas\tKind"}
            value={p.text}
          />
          <div className={`overflow-auto rounded-2xl ${liquidGlassInset}`}>
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="border-b border-white/10 text-white/70">
                <tr>
                  <th className="p-3">Line</th>
                  <th>Article</th>
                  <th>Noun</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {p.rows.map((row) => (
                  <tr className="border-t border-white/10" key={row.id}>
                    <td className="p-3">{row.line}</td>
                    <td>{row.article || "?"}</td>
                    <td>{row.noun || "?"}</td>
                    <td className={row.valid ? "font-semibold text-mint-200" : "font-semibold text-rose-200"}>{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {p.message ? <p className="font-semibold text-mint-200">{p.message}</p> : null}
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={props.onClose} tone="ghost">Done</Button>
        <Button disabled={!p.canImport} onClick={p.confirm}>Import {p.validCount}</Button>
      </Modal.Footer>
    </Modal>
  );
}
